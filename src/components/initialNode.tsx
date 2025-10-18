"use client"


import type { NodeProps } from "@xyflow/react"
import { PlusIcon } from "lucide-react"
import {memo,useState} from 'react'
import { PlaceholderNode } from "./react-flow/placeholder-node"
import { WorkflowNode } from "./workflow-node"


export const InitialNode = memo ((props:NodeProps) =>{

        return (
           <WorkflowNode
           name="Intitial Node"
           description="Click to addd a node"
        //    showToolbar={false}
           >
             <PlaceholderNode
                {...props}  
               onClick={() =>{}}

            >
                <div className="cursor-poiinter flex items-center justify-center">
                    <PlusIcon className="size-4"/>
                </div>
            </PlaceholderNode>
           </WorkflowNode>
        )

})


InitialNode.displayName = "IntialNode"