import { server } from './infrastucture/trpc/index.js'
import { parsedEnv } from './infrastucture/env/env.js'

console.log(`Starting with ${parsedEnv.NODE_ENV} env`)
console.log('MODE:', parsedEnv.LAUNCH_MODE)

if (parsedEnv.NODE_ENV !== 'test') {
  server.listen(parsedEnv.PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${parsedEnv.PORT}`)
  })
}
