
import { WorkflowsRouter } from '@/features/workflows/servers/routers';
import {  createTRPCRouter } from '../init';
import { credentialsRouter } from '@/features/credentials/server/routers';


export const appRouter = createTRPCRouter({
  workflow: WorkflowsRouter,
  credentials: credentialsRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;