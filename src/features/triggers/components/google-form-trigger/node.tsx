import { NodeProps } from "@xyflow/react";
import { memo, useState } from "react";
import { BaseTriggerNode } from "../base-trigger-node";
import { GoogleFormTriggerDialog } from "./dialog";

import { fetchGoogleFormTriggerRealtimeToken,  } from "./actions";

import { GOOGLE_TRIGGER_CHANNEL_NAME } from "@/inngest/channels/google-form-trigger";
import { useNodeStatus } from "@/features/executions/hooks/use-node-stauts";

export const GoogleFormTrigger = memo((props:NodeProps) =>{
   const [dialogeOpen, setDialogeOpen] = useState(false);


const nodeStatus = useNodeStatus({
  nodeId: props.id,
  channel: GOOGLE_TRIGGER_CHANNEL_NAME,
  topic: 'status',
  refreshToken: fetchGoogleFormTriggerRealtimeToken
})


    const handleOpenSettings=() =>setDialogeOpen(true)

    return(
        <>

       <GoogleFormTriggerDialog
  open={dialogeOpen}
  onOpenChange={setDialogeOpen}
/>

<BaseTriggerNode
  {...props}
  icon="/logos/googleform.svg"
  name="Google Form"
  description="When form is submitted"
  status={nodeStatus}
  onSettings={handleOpenSettings}
  onDoubleClick={handleOpenSettings}
/>

        </>
    )
})