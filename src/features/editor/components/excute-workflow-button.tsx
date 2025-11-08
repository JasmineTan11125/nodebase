import { Button } from "@/components/ui/button";
import { useExecuteWorkflow } from "@/features/workflows/hooks/use-workflows";
import { FlaskConicalIcon } from "lucide-react";



export const ExecuteWorkflowButton =({
    workflowId,
}:{
    workflowId: string
}) =>{


    const executeWorkflow = useExecuteWorkflow();

    const handleExcute=() =>{
        executeWorkflow.mutate({
            id: workflowId,  
        })
    }
    return (
        <Button size={'lg'} onClick={handleExcute}
                    disabled={executeWorkflow.isPending}>
            <FlaskConicalIcon  className="size-4"
                />
            Execute workflow
        </Button>
    )
}