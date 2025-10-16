
import { inngest } from '@/inngest/client';
import {  baseProcedure, createTRPCRouter, premiumProcedure, protectedProcedure } from '../init';
import prisma from '@/lib/database';
import { TRPCError } from '@trpc/server';


export const appRouter = createTRPCRouter({
  testAi: premiumProcedure.mutation(async() =>{
    await inngest.send({
      name:"execute/ai"
    })

    return {
    success: true, message: "Job queud"
  }
  }),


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