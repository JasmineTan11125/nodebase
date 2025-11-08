import { NodeProps } from "@xyflow/react";
import { memo, useState } from "react";
import { BaseTriggerNode } from "../base-trigger-node";
import { MousePointerIcon } from "lucide-react";
import { ManualTriggerDialog } from "./dialog";
import { useNodeStatus } from "@/features/executions/hooks/use-node-stauts";
import { fetchManualTriggerRealtimeToken } from "./actions";
import { MANUAL_TRIGGER_CHANNEL_NAME } from "@/inngest/channels/manual-trigger";

export const ManualTriggerNode = memo((props:NodeProps) =>{
    const [dialogeOpen,setDialogeOpen] = useState(false)

     const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel:MANUAL_TRIGGER_CHANNEL_NAME,
        topic: 'status',
        refreshToken:fetchManualTriggerRealtimeToken
      })
    

    const handleOpenSettings=() =>setDialogeOpen(true)

    return(
        <>

        <ManualTriggerDialog
        open={dialogeOpen}
        onOpenChange={setDialogeOpen}
        />
            <BaseTriggerNode
            
            {...props}
            icon={MousePointerIcon}
            name="When clicking 'Execute workflow'"
            status={nodeStatus}  
            onSettings= {handleOpenSettings} 
            onDoubleClick={handleOpenSettings} 
            
            />

        
        </>
    )
})