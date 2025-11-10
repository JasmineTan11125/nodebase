import { NodeProps } from "@xyflow/react";
import { memo, useState } from "react";
import { BaseTriggerNode } from "../base-trigger-node";
import { StripeTriggerDialog } from "./dialog";

import { fetchstripeTriggerRealtimeToken } from "./actions";

import { STRIPE_CHANNEL_NAME } from "@/inngest/channels/stripe-trigger";
import { useNodeStatus } from "@/features/executions/hooks/use-node-stauts";

export const StripeTriggerNode = memo((props:NodeProps) =>{
   const [dialogeOpen, setDialogeOpen] = useState(false);


const nodeStatus = useNodeStatus({
  nodeId: props.id,
  channel: STRIPE_CHANNEL_NAME,
  topic: 'status',
  refreshToken: fetchstripeTriggerRealtimeToken
})
 const handleOpenSettings=() =>setDialogeOpen(true)

   return(
        <>

       <StripeTriggerDialog
  open={dialogeOpen}
  onOpenChange={setDialogeOpen}
/>

<BaseTriggerNode
  {...props}
  icon="/logos/stripe.svg"
  name="Stripe"
  description="When stripe event is captured"
  status={nodeStatus}
  onSettings={handleOpenSettings}
  onDoubleClick={handleOpenSettings}
/>
        </>
    )
})