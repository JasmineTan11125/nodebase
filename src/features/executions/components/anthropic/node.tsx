"use client";

import { useReactFlow, type Node, type NodeProps } from "@xyflow/react";

import { memo, useState } from "react";
import { BaseExecutionNode } from "@/features/executions/components/base-execution-node";
import {  anthropciFormValues, AnthropicDialog,  } from "./dialog";
import { useNodeStatus } from "../../hooks/use-node-stauts";

import { fetchANthropicRealtimeToken } from "./actions";

import { ANTHROPIC_CHANNEL_NAME } from "@/inngest/channels/anthropic";


type AnthropicNodeData = {
 variableName?: string;
  credentialId?: string
 systemPrompt?: string;
 userPrompt?: string;

};

type AnthropicNodeType = Node<AnthropicNodeData>;

export const AnthropicNode = memo((props: NodeProps<AnthropicNodeType>) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { setNodes } = useReactFlow();

 const nodeStatus = useNodeStatus({
  nodeId: props.id,
  channel: ANTHROPIC_CHANNEL_NAME,
  topic: 'status',
  refreshToken: fetchANthropicRealtimeToken
})


  const handleOpenSettings = () => setDialogOpen(true);

  const handleSubmit = (values: anthropciFormValues) => {
    setNodes((nodes) =>
      nodes.map((node) => {
        if (node.id === props.id) {
          return {
            ...node,
            data: {
             ...node.data,
             ...values
            },
          };
        }
        return node;
      })
    );
    setDialogOpen(false); 
  };

const nodeData = props.data;
const description = nodeData?.userPrompt
  ? `claude-3-5-haiku-20241022: ${nodeData.userPrompt.slice(0,50)}...`
  : "Not configured";


  return (
    <>
    <AnthropicDialog
  open={dialogOpen}
  onOpenChange={setDialogOpen}
  onSubmit={handleSubmit}
  defaultValues={nodeData}
  
/>


      <BaseExecutionNode
        {...props}
        id={props.id}

        icon='/logos/anthropic.svg'
        name="Anthropic Request"
        status={nodeStatus}
        description={description}
        onSettings={handleOpenSettings}
        onDoubleClick={handleOpenSettings}
      />
    </>
  );
});

AnthropicNode.displayName = "Anthropic";
