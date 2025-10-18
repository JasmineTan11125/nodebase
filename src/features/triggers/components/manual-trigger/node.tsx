import { NodeProps } from "@xyflow/react";
import { memo, useState } from "react";
import { BaseTriggerNode } from "../base-trigger-node";
import { MousePointerIcon } from "lucide-react";
import { ManualTriggerDialog } from "./dialog";

export const ManualTriggerNode = memo((props:NodeProps) =>{
    const [dialogeOpen,setDialogeOpen] = useState(false)

    const nodeStatus = "initial"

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