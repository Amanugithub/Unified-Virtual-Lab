import { ApiBody, ApiHeader } from '@nestjs/swagger'
import { applyDecorators } from '@nestjs/common'
import { z } from 'zod'
type SchemaObject = Extract<Parameters<typeof ApiBody>[0], { schema: unknown }>['schema']

// Keep the API explorer in step with the same schemas used to parse writes.
export function Payload(schema: z.ZodType) {
  return applyDecorators(
    ApiHeader({
      name: 'X-UVL',
      required: true,
      schema: { type: 'string', enum: ['1'], default: '1' },
    }),
    ApiBody({
      schema: z.toJSONSchema(schema, {
        target: 'openapi-3.0',
        io: 'input',
        unrepresentable: 'any',
      }) as SchemaObject,
    }),
  )
}
