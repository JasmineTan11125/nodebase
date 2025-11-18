
import { WorkflowsRouter } from '@/features/workflows/servers/routers';
import {  createTRPCRouter } from '../init';
import { credentialsRouter } from '@/features/credentials/server/routers';
import { executionsRouter } from '../../features/executions/server/routers';


export const appRouter = createTRPCRouter({
  workflow: WorkflowsRouter,
  credentials: credentialsRouter,
  executions: executionsRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;