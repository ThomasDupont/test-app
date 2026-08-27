import { describe, expect, it } from 'vitest'

import { appRouter } from './appRouter.js'

describe('appRouter', () => {
  it('returns a healthy status', async () => {
    const caller = appRouter.createCaller({})

    await expect(caller.healthCheck()).resolves.toEqual({
      status: 'ok',
    })
  })
})
