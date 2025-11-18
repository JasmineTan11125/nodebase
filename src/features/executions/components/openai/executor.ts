import type { NodeExecutor } from '@/features/executions/type'
import {createOpenAI} from '@ai-sdk/openai'
import Handlebars from 'handlebars'
import {generateText} from 'ai'

import { NonRetriableError } from 'inngest'
import { openAIChannel } from '@/inngest/channels/openAI'
import prisma from '@/lib/database'
import { decrypt } from '@/lib/encryption'

Handlebars.registerHelper('json', (context) => {
  const jsonString = JSON.stringify(context, null, 2)
  const SafeString = new Handlebars.SafeString(jsonString)
  return SafeString
})

type openaiData = {
  variableName?: string
  credentialId?: string
  systemPrompt?: string
  userPrompt?: string
}

export const OpenAIExecuter: NodeExecutor<openaiData> = async ({
  data,
  nodeId,userId,
  context,
  step,
  publish,
}) => {
  await publish(
    openAIChannel().status({
      nodeId,
      status: 'loading',
    }),
  )
if(!data.variableName){
  await publish(
  openAIChannel().status({
    nodeId, status:'error'
  }))

  throw new NonRetriableError('OpenAI node: variable name is missing')
}
 if(!data.credentialId){
   await publish(
     openAIChannel().status({
       nodeId,
       status: 'error',
     })
   )
   throw new NonRetriableError('OpenAI node: Credential is required')
 }
 
  
  if(!data.userPrompt){
  await publish(openAIChannel().status({
    nodeId, 
    status:'error'
  }))

  throw new NonRetriableError('OpenAI node: User prompt is missing')
}



  const systemPrompt = data.systemPrompt ?
  Handlebars.compile(data.systemPrompt)(context)
  :"You are a helpful assistent"


  const userPrompt = Handlebars.compile(data.userPrompt)(context)


 const credential = await step.run('get-credential',() =>{
   return prisma.credential.findUnique({
     where:{
       id:data.credentialId,
       userId
     }
   })
 })
 
 if(!credential){
   throw new NonRetriableError('OpenAI node: Credential not found')
 }

  const openAI = createOpenAI({
    apiKey:decrypt(credential.value)
  })


  try {
      const {steps} = await step.ai.wrap(
        'openAI-generate-text',
        generateText,
        {
          model: openAI("gpt-3.5-turbo"),
          system: systemPrompt,
          prompt: userPrompt,
          experimental_telemetry:{
            isEnabled: true,
            recordInputs: true,
            recordOutputs: true
          },
        },
      )

      const text = steps[0].content[0].type=== 'text'? steps[0].content[0].text :"";

      await publish(
        openAIChannel().status({
          nodeId,
          status: 'success'
        })
      )

      return{
        ...context,
        [data.variableName]:{
          text,
        }
      }

  } catch (error){
        await publish(
          openAIChannel().status({
            nodeId,
            status:'error'
          })
        )
        throw error
  }     



  
}
