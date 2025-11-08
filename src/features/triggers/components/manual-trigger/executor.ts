import type{
    NodeExecutor    
} from '@/features/executions/type'

type ManualTriggerData = Record<string, unknown>

export const manualTriggerExecutor: NodeExecutor<ManualTriggerData> = async({
    
    nodeId,
    context, step
})=>{
        //Todo: publish "loading" state for manual trigger

        const result = await step.run('manual-trigger', async() =>context);


        //ToDO: publish "sucess" state for manual trigger


        return result;
}