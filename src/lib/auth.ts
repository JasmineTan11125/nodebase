import {checkout, polar, portal} from "@polar-sh/better-auth"
import {betterAuth, string} from 'better-auth'
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from '@/lib/database';
import { polarClient } from "./polar";



export const auth = betterAuth({
    database: prismaAdapter(prisma,{
        provider: 'postgresql'
    }),
    emailAndPassword:{
        enabled: true,
        autoSignIn: true,
    },
    socialProviders:{
        github: {
    clientId: process.env.GITHUB_CLIENT_ID as string,
    clientSecret: process.env.GITHUB_CLIENT_SECRET as string,   
   
  },
  google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
 
       
    },
    plugins:[
        polar({
            client: polarClient,
            createCustomerOnSignUp: true,
            use:[
                checkout({
                    products:[
                        {
                            productId: "04babbc8-fcc6-43da-8b5c-2ce2791964d9",
                            slug:"pro",

                        },
                       
                    ],
                    successUrl:process.env.POLAR_SUCCESS_URL,
                    authenticatedUsersOnly: true,
                }),
                portal(
                    
                )
            ]
        })
    ]
})