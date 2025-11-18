"use client"


import { useState, useCallback, useMemo } from 'react';
import {
    ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge,
    type Node,
    type Edge,
    type NodeChange,
    type EdgeChange,
    type Connection,
    Background,
    Controls,
    MiniMap,
    Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { ErrorView, LoadingView } from "@/components/entity-views"
import { useSuspenseWorkflow } from "@/features/workflows/hooks/use-workflows"
import { nodeCompoents } from '@/config/node-compoents';
import { AddNodeButton } from './add-node-button';
import { useSetAtom } from 'jotai';
import { editorAtom } from '../store/atom';
import { NodeType } from '../../../../prisma/prisma/generated';
import { ExecuteWorkflowButton } from './excute-workflow-button';




export const EditorLoading = () => {
    return <LoadingView message="Loading editor....." />
}


export const EditorError = () => {
    return <ErrorView message="Error loading editor" />
}

export const Editor = ({ workflowId }: { workflowId: string }) => {
    const { data: workflow } = useSuspenseWorkflow(workflowId);



    const setEditor = useSetAtom(editorAtom)

    const [nodes, setNodes] = useState<Node[]>(workflow.nodes);
    const [edges, setEdges] = useState<Edge[]>(workflow.edges);





    const onNodesChange = useCallback(
        (changes: NodeChange[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
        [],
    );
    const onEdgesChange = useCallback(
        (changes: EdgeChange[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
        [],
    );
    const onConnect = useCallback(
        (params: Connection) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        [],
    );

const hansManualTrigger = useMemo(() =>{
    return nodes.some((node) => node.type === NodeType.MANUAL_TRIGGER);

},[nodes])

    return (

        <div className='size-full'>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeCompoents}
                onInit={setEditor}
                fitView
                snapGrid={[10,10]}
                snapToGrid
                panOnScroll
                panOnDrag ={false}
                selectionOnDrag
            >
                <Background />
                <Controls />
                <MiniMap />
                <Panel position='top-right'>
                    <AddNodeButton />
                </Panel>
                {
                    hansManualTrigger && (
                    <Panel position='bottom-center'>
                    <ExecuteWorkflowButton workflowId={workflowId} />
                </Panel>)
                }
            </ReactFlow>
        </div>

    )

}


