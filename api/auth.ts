import { Payload } from './payload'
import {
  Controller,
  Get,
  Post,
  Delete,
  Patch,
  Body,
  Req,
  Res,
  Inject,
  Injectable,
  UnauthorizedException,
  ConflictException,
  UseGuards,
  createParamDecorator,
  ServiceUnavailableException,
  type ExecutionContext,
  type CanActivate,
} from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { ApiCookieAuth } from '@nestjs/swagger'
import { parseCookie } from 'cookie'
import { randomBytes, createHash, scrypt, timingSafeEqual } from 'node:crypto'
import type { Request, Response } from 'express'
import { z } from 'zod'
import { Database } from './database'
import { Prisma } from './generated/client'
const username = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9][a-z0-9_-]{2,31}$/)
const password = z.string().min(12).max(128)
const credentials = z.strictObject({ username, password })
const reset = credentials.extend({ code: z.string().trim().length(43) })
const profile = z.strictObject({
  name: z.string().trim().min(1).max(60),
  grade: z.union([z.literal(11), z.literal(12), z.null()]),
})
const rotate = z.strictObject({ current: password, password })
const deletion = z.strictObject({ password })
const sessionCookie = process.env.NODE_ENV === 'production' ? '__Host-uvl' : 'uvl'
const lifetime = 14 * 24 * 60 * 60 * 1000
const settings = {
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  httpOnly: true,
  path: '/',
}
const fields = { id: true, username: true, name: true, grade: true } as const
const digest = (s: string) => createHash('sha256').update(s).digest('hex')
const token = () => randomBytes(32).toString('base64url')
const cookie = (req: Request) => digest(parseCookie(req.headers.cookie ?? '')[sessionCookie] ?? '')
const wrong = () => new UnauthorizedException('Credentials are incorrect or expired.')
const limits = { default: { limit: 10, ttl: 60000 } }
let active = 0
async function derive(secret: string, salt = randomBytes(16).toString('hex')) {
  if (active >= 4) throw new ServiceUnavailableException('Please retry in a moment.')
  active++
  try {
    const key = await new Promise<Buffer>((resolve, reject) =>
      scrypt(secret, salt, 32, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }, (err, value) =>
        err ? reject(err) : resolve(value),
      ),
    )
    return salt + ':' + key.toString('hex')
  } finally {
    active--
  }
}
async function verify(value: string, stored?: string) {
  const expected = stored ?? '0'.repeat(32) + ':' + '0'.repeat(64)
  const check = await derive(value, expected.split(':')[0])
  if (!timingSafeEqual(Buffer.from(check), Buffer.from(expected)) || !stored) throw wrong()
}
type OwnerRequest = Request & { owner: string }
export const Owner = createParamDecorator(
  (_: unknown, c: ExecutionContext) => c.switchToHttp().getRequest<OwnerRequest>().owner,
)
@Injectable()
export class SignedIn implements CanActivate {
  constructor(@Inject(Database) private db: Database) {}
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<OwnerRequest>()
    const session = await this.db.login.findUnique({ where: { digest: cookie(req) } })
    if (!session || session.expires <= new Date())
      throw new UnauthorizedException('Please sign in again.')
    // A second tab may have changed the browser cookie since this draft was made.
    if (req.get('x-student') && req.get('x-student') !== session.studentId) throw wrong()
    req.owner = session.studentId
    return true
  }
}
@Controller('auth')
export class Auth {
  constructor(@Inject(Database) private db: Database) {}
  private session() {
    const raw = token()
    return { raw, entry: { digest: digest(raw), expires: new Date(Date.now() + lifetime) } }
  }
  @Post('register')
  @Payload(credentials)
  @Throttle(limits)
  async register(@Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    const data = credentials.parse(body)
    const recoveryCode = token(),
      login = this.session()
    try {
      const student = await this.db.student.create({
        data: {
          username: data.username,
          name: data.username,
          password: await derive(data.password),
          recovery: digest(recoveryCode),
          sessions: { create: login.entry },
        },
        select: fields,
      })
      res.cookie(sessionCookie, login.raw, { ...settings, maxAge: lifetime })
      return { student, recoveryCode }
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002')
        throw new ConflictException('Choose another username.')
      throw e
    }
  }
  @Post('login')
  @Payload(credentials)
  @Throttle(limits)
  async login(@Body() body: unknown, @Res({ passthrough: true }) res: Response) {
    const data = credentials.parse(body)
    const account = await this.db.student.findUnique({ where: { username: data.username } })
    await verify(data.password, account?.password)
    if (!account) throw wrong()
    const login = this.session()
    const student = await this.db.$transaction(async (tx) => {
      // Lock the student before issuing a session so concurrent recovery cannot leave an old login active.
      const result = await tx.student.updateMany({
        where: { id: account.id, password: account.password },
        data: { password: account.password },
      })
      if (!result.count) throw wrong()
      await tx.login.deleteMany({ where: { expires: { lte: new Date() } } })
      await tx.login.create({ data: { studentId: account.id, ...login.entry } })
      return tx.student.findUniqueOrThrow({ where: { id: account.id }, select: fields })
    })
    res.cookie(sessionCookie, login.raw, { ...settings, maxAge: lifetime })
    return { student }
  }
  @Post('recover')
  @Payload(reset)
  @Throttle(limits)
  async recover(@Body() body: unknown) {
    const data = reset.parse(body)
    const recoveryCode = token(),
      hash = await derive(data.password)
    await this.db.$transaction(async (tx) => {
      const changed = await tx.student.updateManyAndReturn({
        where: { username: data.username, recovery: digest(data.code) },
        data: { password: hash, recovery: digest(recoveryCode) },
        select: { id: true },
      })
      if (!changed.length) throw wrong()
      await tx.login.deleteMany({ where: { studentId: changed[0].id } })
    })
    return { recoveryCode }
  }
  @Post('logout')
  @Payload(z.strictObject({}))
  @UseGuards(SignedIn)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.db.login.deleteMany({ where: { digest: cookie(req) } })
    res.clearCookie(sessionCookie, settings)
    return { ok: true }
  }
}
@ApiCookieAuth()
@UseGuards(SignedIn)
@Controller('account')
export class Account {
  constructor(@Inject(Database) private db: Database) {}
  @Get() async profile(@Owner() id: string) {
    return this.db.student.findUniqueOrThrow({ where: { id }, select: fields })
  }
  @Patch() @Payload(profile) update(@Owner() id: string, @Body() body: unknown) {
    const data = profile.parse(body)
    return this.db.student.update({ where: { id }, data, select: fields })
  }
  @Post('credentials')
  @Payload(rotate)
  @Throttle(limits)
  async change(
    @Owner() id: string,
    @Body() body: unknown,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { current, password: next } = rotate.parse(body)
    const student = await this.db.student.findUniqueOrThrow({ where: { id } })
    await verify(current, student.password)
    const recoveryCode = token()
    await this.db.student.update({
      where: { id, password: student.password },
      data: {
        password: await derive(next),
        recovery: digest(recoveryCode),
        sessions: { deleteMany: {} },
      },
    })
    res.clearCookie(sessionCookie, settings)
    return { recoveryCode }
  }
  @Delete()
  @Payload(deletion)
  @Throttle(limits)
  async remove(
    @Owner() id: string,
    @Body() body: unknown,
    @Res({ passthrough: true }) res: Response,
  ) {
    const input = deletion.parse(body)
    const student = await this.db.student.findUniqueOrThrow({ where: { id } })
    await verify(input.password, student.password)
    await this.db.student.delete({ where: { id, password: student.password } })
    res.clearCookie(sessionCookie, settings)
    return { ok: true }
  }
}
