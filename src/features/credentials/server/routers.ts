import { generateSlug } from "random-word-slugs";
import prisma from "@/lib/database";
import {
  createTRPCRouter,
  premiumProcedure,
  protectedProcedure,
} from "@/trpc/init";
import z from "zod";
import { PAGINATION } from "@/config/constants";
import { CredentialType,  } from "@/generated/prisma";

export const credentialsRouter = createTRPCRouter({

  // Create credential
  create: premiumProcedure
  .input(
    z.object({
      name: z.string().min(1, "Name is required"),
      type: z.enum(CredentialType),
      value:z.string().min(1, "Value is required")
    })
  )
  .mutation(({ ctx,input }) => {
    const {name, value,type} =input;
    return prisma.credential.create({
      data: {
        name,
        userId: ctx.auth.user.id,
       type,
       value //Todo : consider encrypting in productions
      },
    });
  }),

  // Delete credential
  remove: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return prisma.credential.delete({
  where: {
    id: input.id,
    userId: ctx.auth.user.id,
  },
});

    }),

  // Update credential name
  update: protectedProcedure
    .input(z.object({ id: z.string(),
        name: z.string().min(1, "Name is required"),
      type: z.enum(CredentialType),
      value:z.string().min(1, "Value is required")
      
    })
  )
    .mutation(({ ctx, input }) => {
      const {id, name,type, value} = input;
      const credential =  prisma.credential.findUnique({
        where: {id,userId: ctx.auth.user.id}
      })

      return prisma.credential.update({
        where:{
          id, userId: ctx.auth.user.id
        },
        data:{
          name, type, value // Todo: consider encrypting in production
        }
      })
    }),
  // Get one credential
  getOne: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query( ({ ctx, input }) => {
      return prisma.credential.findUniqueOrThrow({
        where: {
          id: input.id,
          userId: ctx.auth.user.id,
        },
       
      });

    }),

  // Get many credentials (paginated)
  getMany: protectedProcedure
    .input(
      z.object({
        page: z.number().default(PAGINATION.DEFULT_PAGE),
        pageSize: z
          .number()
          .min(PAGINATION.MIN_PAGE_SIZE)
          .max(PAGINATION.MAX_PAGE_SIZE)
          .default(PAGINATION.DEFULT_PAGE_SIZE),
        search: z.string().default(""),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, pageSize, search } = input;

      const [items, totalCount] = await Promise.all([
        prisma.credential.findMany({
          skip: (page - 1) * pageSize,
          take: pageSize,
          where: {
            userId: ctx.auth.user.id,
            name: { contains: search, mode: "insensitive" },
          },
          orderBy: { updatedAt: "desc" },
          
        }
      ),
        prisma.credential.count({
          where: {
            userId: ctx.auth.user.id,
            name: { contains: search, mode: "insensitive" },
          },
        }),
      ]);

      const totalPages = Math.ceil(totalCount / pageSize);
      const hasNextPage = page < totalPages;
      const hasPreviousPage = page > 1;

      return {
        items,
        page,
        pageSize,
        totalCount,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      };
    }),

    getByType: protectedProcedure
    .input(
      z.object({
        type:z.enum(CredentialType)
      })
    )
    .query(({input, ctx}) =>{
        const {type} = input


        return prisma.credential.findMany({
          where:{
            type, userId: ctx.auth.user.id
          },
          orderBy:{
            updatedAt: 'desc',
          },
        })
    })

});
