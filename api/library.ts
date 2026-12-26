import { Payload } from './payload'
import {
  Controller,
  Inject,
  Post,
  Get,
  UseGuards,
  Body,
  ConflictException,
  Param,
  Res,
} from '@nestjs/common'
import { ApiCookieAuth, ApiParam } from '@nestjs/swagger'
import { z } from 'zod'
import type { Response } from 'express'
import { Database } from './database'
import { Prisma } from './generated/client'
import { Owner, SignedIn } from './auth'
import { checkState, definition, invalid, note, state } from './models'
import { report } from '../src/framework/report'

const base = z.strictObject({
  lab: z.string(),
  revision: z.int().min(0).max(2147483646),
  mutation: z.uuid(),
  key: z.string().max(64),
})
const write = z.discriminatedUnion('kind', [
  base.extend({ kind: z.literal('star'), data: z.literal(true).nullable() }),
  base.extend({ kind: z.literal('lab'), data: state.nullable() }),
  base.extend({ kind: z.literal('notebook'), key: z.uuid(), data: note.nullable() }),
])
export const selection = {
  kind: true,
  key: true,
  lab: true,
  mutation: true,
  revision: true,
  data: true,
  updatedAt: true,
} as const
@ApiCookieAuth()
@UseGuards(SignedIn)
@Controller('library')
export class Library {
  constructor(@Inject(Database) private db: Database) {}
  @Get() async list(@Owner() studentId: string) {
    return this.db.item.findMany({
      where: { studentId },
      select: selection,
      orderBy: { updatedAt: 'asc' },
    })
  }
  @Post('sync')
  @Payload(write)
  async apply(@Owner() studentId: string, @Body() body: unknown) {
    const parsed = write.parse(body)
    const { kind, key, lab, revision, mutation } = parsed
    if (kind !== 'notebook' && key !== lab) invalid()
    const d = await definition(lab)
    if (parsed.kind === 'lab' && parsed.data) checkState(d, parsed.data)
    if (parsed.kind === 'notebook' && parsed.data) {
      const n = parsed.data
      checkState(d, n.session)
      if (n.pair.some((i) => i >= n.session.rows.length)) invalid()
    }
    const identity = { studentId, kind, key }
    const data = parsed.data ?? Prisma.DbNull
    return this.db.$transaction(async (tx) => {
      // Serialize one student's changes, including creation and replays of offline requests.
      await tx.$queryRaw`SELECT id FROM "Student" WHERE id=${studentId}::uuid FOR UPDATE`
      const where = { studentId_kind_key: identity }
      const current = await tx.item.findUnique({ where, select: selection })
      if (current?.mutation === mutation) return current
      if ((current?.revision ?? 0) !== revision || (current && current.lab !== lab))
        throw new ConflictException({ message: 'This item changed on another device.', current })
      if (
        parsed.data &&
        !current?.data &&
        kind === 'notebook' &&
        (await tx.item.count({ where: { studentId, kind, data: { not: Prisma.DbNull } } })) >= 1000
      )
        invalid('Notebook limit reached.')
      return tx.item.upsert({
        where,
        select: selection,
        create: { ...identity, lab, mutation, data },
        update: { mutation, data, revision: { increment: 1 } },
      })
    })
  }
  @Get('reports/:key')
  @ApiParam({ name: 'key', type: String })
  async download(@Owner() studentId: string, @Param('key') key: string, @Res() res: Response) {
    const item = await this.db.item.findFirstOrThrow({
      where: {
        studentId,
        kind: 'notebook',
        key: z.uuid().parse(key),
        data: { not: Prisma.DbNull },
      },
    })
    const n = note.parse(item.data)
    const d = await definition(item.lab)
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    )
    res
      .attachment(d.id + '-report.html')
      .send(report(d, n.session.rows, n.session.conclusion ?? '', n.pair, n))
  }
}
