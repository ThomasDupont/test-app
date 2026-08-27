import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { appRouter } from './appRouter.js';
 
export const server = createHTTPServer({
  router: appRouter,
});
