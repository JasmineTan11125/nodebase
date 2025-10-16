
import { WorkflowsRouter } from '@/features/workflows/servers/routers';
import {  createTRPCRouter } from '../init';


export const appRouter = createTRPCRouter({
  workflow: WorkflowsRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;