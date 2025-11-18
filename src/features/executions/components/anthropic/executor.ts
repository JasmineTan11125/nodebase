import type { NodeExecutor } from '@/features/executions/type'
import {createAnthropic} from '@ai-sdk/anthropic'
import Handlebars from 'handlebars'
import {generateText} from 'ai'

import { NonRetriableError } from 'inngest'

import { anthropicChannel } from '@/inngest/channels/anthropic'
import prisma from '@/lib/database'
import { decrypt } from '@/lib/encryption'

Handlebars.registerHelper('json', (context) => {
  const jsonString = JSON.stringify(context, null, 2)
  const SafeString = new Handlebars.SafeString(jsonString)
  return SafeString
})

type anthropicData = {
  variableName?: string
  credentialId?: string
  systemPrompt?: string
  userPrompt?: string
}

export const anthropicExecuter: NodeExecutor<anthropicData> = async ({
  data,
  nodeId,
  userId,
  context,
  step,
  publish,
}) => {
  await publish(
    anthropicChannel().status({
      nodeId,
      status: 'loading',
    }),
  )
if(!data.variableName){
  await publish( 
  anthropicChannel().status({
    nodeId, status:'error'
  }))

  throw new NonRetriableError('Anthropic node: variable name is missing')
}
 if(!data.credentialId){
   await publish(
     anthropicChannel().status({
       nodeId,
       status: 'error',
     })
   )
   throw new NonRetriableError('Anthropic node: Credential is required')
 }
 
  if(!data.userPrompt){
  await publish(anthropicChannel().status({
    nodeId, 
    status:'error'
  }))

  throw new NonRetriableError('Anthropic node: User prompt is missing')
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
  throw new NonRetriableError('Anthropic Credential not found')
}

  const anthropic = createAnthropic({
    apiKey:decrypt(credential.value)
  })


  try {
      const {steps} = await step.ai.wrap(
        'Anthropic-generate-text',
        generateText,
        {
          model: anthropic("claude-3-5-haiku-20241022"),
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
        anthropicChannel().status({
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
          anthropicChannel().status({
            nodeId,
            status:'error'
          })
        )
        throw error
  }     



  
}
