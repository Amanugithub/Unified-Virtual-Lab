import 'reflect-metadata'
import { Module, Catch, type ExceptionFilter, type ArgumentsHost } from '@nestjs/common'
import { APP_GUARD, NestFactory } from '@nestjs/core'
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import type { Request, Response, NextFunction } from 'express'
import { json } from 'express'
import helmet from 'helmet'
import { ZodError } from 'zod'
import { Database } from './database'
import { Account, Auth, SignedIn } from './auth'
import { Learning } from './learning'
import { Library } from './library'
import { Prisma } from './generated/client'

@Catch(ZodError, Prisma.PrismaClientKnownRequestError)
class InputErrors implements ExceptionFilter {
  catch(err: ZodError | Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>()
    if (err instanceof ZodError) {
      res
        .status(400)
        .json({ message: 'Check ' + (err.issues[0].path.join('.') || 'request') + '.' })
      return
    }
    const missing = err.code === 'P2025'
    if (!missing) console.error('Database request failed', err.code)
    res
      .status(missing ? 404 : 500)
      .json({ message: missing ? 'Not found.' : 'Could not save your changes.' })
  }
}
@Module({
  imports: [ThrottlerModule.forRoot([{ ttl: 60000, limit: 300 }])],
  controllers: [Auth, Account, Library, Learning],
  providers: [Database, SignedIn, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
class ApiModule {}
const app = await NestFactory.create(ApiModule, { bodyParser: false })
const production = process.env.NODE_ENV === 'production'
const origin = process.env.APP_ORIGIN ?? 'http://localhost:5173'
if (production && (!origin.startsWith('https://') || new URL(origin).origin !== origin))
  throw Error('Set APP_ORIGIN to the public HTTPS origin')
if (process.env.TRUST_PROXY === '1') app.getHttpAdapter().getInstance().set('trust proxy', 1)
app.setGlobalPrefix('api')
app.use(helmet({ contentSecurityPolicy: production ? undefined : false }))
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Cache-Control', 'no-store')
  if (req.path === '/api/health' && req.method === 'GET') {
    app.get(Database).$queryRaw`SELECT 1`.then(
      () => res.json({ ok: true }),
      () => res.status(503).json({ ok: false }),
    )
    return
  }
  if (
    req.method !== 'GET' &&
    req.method !== 'HEAD' &&
    (req.get('origin') !== origin || req.get('x-uvl') !== '1' || !req.is('application/json'))
  ) {
    res.status(403).json({ message: 'Use the configured app origin and JSON client.' })
    return
  }
  next()
})
app.use(json({ limit: '2mb' }))
app.useGlobalFilters(new InputErrors())
if (!production) {
  const doc = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('Unified Virtual Lab')
      .setDescription('Student API. See docs/backend.md for payloads and sync rules.')
      .setVersion('1')
      .addCookieAuth('uvl')
      .build(),
  )
  SwaggerModule.setup('api/docs', app, doc)
}
app.enableShutdownHooks()
await app.listen(Number(process.env.PORT ?? 3100), process.env.HOST ?? '127.0.0.1')
