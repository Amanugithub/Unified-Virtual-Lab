import { Injectable, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/client'

@Injectable()
export class Database extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) throw Error('DATABASE_URL is required')
    super({ adapter: new PrismaPg({ connectionString, max: 10, connectionTimeoutMillis: 5000 }) })
  }
  async onModuleInit() {
    await this.$connect()
    await this.$queryRaw`SELECT 1 FROM "Student" LIMIT 1`
  }
  async onModuleDestroy() {
    await this.$disconnect()
  }
}
