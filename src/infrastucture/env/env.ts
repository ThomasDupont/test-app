import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  LAUNCH_MODE: z.enum(['live', 'stub']).default('live'),
})

export type Env = z.infer<typeof envSchema>

export const parsedEnv = envSchema.parse(process.env)
