import { publicProcedure, router } from './trpc.js'

export const appRouter = router({
  healthCheck: publicProcedure.query(() => ({
    status: 'ok',
  })),
})

export type AppRouter = typeof appRouter
