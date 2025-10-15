
import { inngest } from '@/inngest/client';
import {  createTRPCRouter, protectedProcedure } from '../init';
import prisma from '@/lib/database';

export const appRouter = createTRPCRouter({
 getWorkflows: protectedProcedure.query(async () => {
  return await prisma.workflow.findMany()
}),
createWorkflow: protectedProcedure.mutation(async () => {

  await inngest.send({
    name: "test/hello.world",
    data:{
      email: "sankar241101@gmail.com"
    }
  })

  return {
    success: true, message: "Job queud"
  }
}),

});

// export type definition of API
export type AppRouter = typeof appRouter;