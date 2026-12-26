import { Payload } from './payload'
import { Body, Controller, Get, Inject, Param, Post, UseGuards } from '@nestjs/common'
import { ApiCookieAuth, ApiParam } from '@nestjs/swagger'
import { Throttle } from '@nestjs/throttler'
import { z } from 'zod'
import { Database } from './database'
import { SignedIn, Owner } from './auth'
import { catalogue } from '../src/simulations/catalogue'
import { definition, gradeChallenge, trial } from './models'
import { quiz } from './questions'

const attempt = z.discriminatedUnion('kind', [
  z.strictObject({ id: z.uuid(), kind: z.literal('quiz'), choice: z.int().min(0).max(2) }),
  z.strictObject({ id: z.uuid(), kind: z.literal('challenge'), trial }),
])

type Result = { lab: string; kind: string; passed: boolean; createdAt: Date }
export function insights(rows: Result[], grade: number | null, now = new Date()) {
  const status = new Map<string, Map<string, boolean>>()
  const days = new Set<number>()
  for (const row of rows) {
    const lab = status.get(row.lab) ?? new Map<string, boolean>()
    if (!lab.has(row.kind)) lab.set(row.kind, row.passed)
    status.set(row.lab, lab)
    days.add(Math.floor(row.createdAt.getTime() / 86400000))
  }
  let day = Math.floor(now.getTime() / 86400000)
  if (!days.has(day)) day--
  let streak = 0
  while (days.has(day--)) streak++
  const mastery = catalogue.map((l) => {
    const current = status.get(l.id)
    const score = Number(!!current?.get('quiz')) + Number(!!current?.get('challenge'))
    const review = current && [...current.values()].includes(false)
    return {
      lab: l.id,
      score,
      reason: review
        ? 'Retry a missed question'
        : score === 1
          ? 'Finish the second check'
          : score === 2
            ? 'Both checks passed'
            : 'Explore a new topic',
      priority:
        (review ? 0 : current ? 2 : 4) +
        Number(!!grade && !l.pairs.some((p) => p.endsWith(String(grade)))),
    }
  })
  const mastered = mastery.filter((m) => m.score === 2).length
  return {
    attempts: rows.length,
    passed: rows.filter((r) => r.passed).length,
    streak,
    mastered,
    achievements: [
      ...(rows.some((r) => r.passed) ? ['First correct answer'] : []),
      ...(mastered ? ['First lab mastered'] : []),
      ...(mastered >= 5 ? ['Five labs mastered'] : []),
      ...(streak >= 3 ? ['Three days of practice'] : []),
    ],
    mastery: mastery.filter((m) => status.has(m.lab)),
    recommendations: mastery
      .filter((m) => m.score < 2)
      .sort((a, b) => a.priority - b.priority)
      .slice(0, 5),
    recent: rows.slice(0, 20),
  }
}
@ApiCookieAuth()
@UseGuards(SignedIn)
@Controller('learning')
export class Learning {
  constructor(@Inject(Database) private db: Database) {}
  @Get('summary')
  async summary(@Owner() studentId: string) {
    const student = await this.db.student.findUniqueOrThrow({
      where: { id: studentId },
      select: { grade: true },
    })
    const rows = await this.db.attempt.findMany({
      where: { studentId },
      orderBy: { createdAt: 'desc' },
      select: { lab: true, kind: true, passed: true, createdAt: true },
    })
    return insights(rows, student.grade)
  }
  @Get(':lab/quiz')
  @ApiParam({ name: 'lab', type: String })
  async question(@Param('lab') lab: string) {
    const { question, options } = quiz(await definition(lab))
    return { question, options }
  }
  @Post(':lab/attempts')
  @Payload(attempt)
  @ApiParam({ name: 'lab', type: String })
  @Throttle({ default: { limit: 45, ttl: 60000 } })
  async submit(@Owner() studentId: string, @Param('lab') lab: string, @Body() body: unknown) {
    const d = await definition(lab)
    const request = attempt.parse(body)
    const { id, kind } = request
    const result =
      kind === 'quiz'
        ? (() => {
            const q = quiz(d)
            return { passed: q.correct === request.choice, feedback: q.why }
          })()
        : gradeChallenge(d, request.trial)
    return this.db.attempt.upsert({
      where: { studentId_id: { studentId, id } },
      update: {},
      create: { studentId, id, lab, kind, ...result },
      select: { id: true, lab: true, kind: true, passed: true, feedback: true, createdAt: true },
    })
  }
}
