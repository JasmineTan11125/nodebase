import { InitialNode } from "@/components/initialNode";
import { NodeType } from "@/generated/prisma"
import type { NodeTypes } from "@xyflow/react"

export const nodeCompoents ={
    [NodeType.INITIAL] : InitialNode,

}as const satisfies NodeTypes;



export type RegisteredNodeType = keyof typeof nodeCompoents;
