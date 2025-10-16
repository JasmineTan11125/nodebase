// 'use client'


// import React from "react";
// import { useSuspenseWorkflows } from "../hooks/use-workflows"
// import { EntityContainer, EntityHeader } from "@/components/entity-views";

// export const WorkflowList = () =>{
//     const workflows = useSuspenseWorkflows();


//     return(
//         <p>
//             {JSON.stringify(workflows.data, null,2)}
//         </p>
//     )

// }


// export const  WorkfolwsHeader =({disabled}:{disabled?:boolean}) =>{
//     return(
//         <>

//             <EntityHeader

//         title="Workflows"
//         description="Create and manage your workflows"
//         onNew={() =>{}}
//         newButtonLabel="New workflow"
//         disabled={disabled}
//         isCreating={false}


//             />
//         </>
//     )
// }


// export const WorkflowContainer =({
//     children
// }:{
//     children:React.ReactNode;
// }) =>{
//     <EntityContainer

//      header={<WorkfolwsHeader/>}
//     search={<></>}
//     pagination={<></>}

//     >
//         {children}

//     </EntityContainer>
// }




'use client'

import React from "react";
import { useCreateWorkflow, useSuspenseWorkflows } from "../hooks/use-workflows";
import { EntityContainer, EntityHeader } from "@/components/entity-views";
import { useUpgradeModel } from "../hooks/use-upgrade-modal";
import {useRouter} from 'next/navigation'

export const WorkflowList = () => {
    const workflows = useSuspenseWorkflows();

    return (
        <div className="flex-1 flex justify-center items-center">{JSON.stringify(workflows.data, null, 2)}</div>
    );
}

export const WorkflowsHeader = ({ disabled }: { disabled?: boolean }) => {

    const createWorkflow = useCreateWorkflow();
    const router = useRouter()
    const { handleError, model } = useUpgradeModel()

    const handleCreate = () => {
        createWorkflow.mutate(undefined, {
            onSuccess:(data) =>{
                router.push(`/workflows/${data.id}`)
            },


            onError: (error) => {

                handleError(error)

                console.error(error)
            }
        })
    }

    return (
        <>

            {model}
            <EntityHeader
                title="Workflows"
                description="Create and manage your workflows"
                onNew={handleCreate}
                newButtonLabel="New workflow"
                disabled={disabled}
                isCreating={createWorkflow.isPending}
            />

        </>
    );
}

export const WorkflowContainer = ({ children }: { children: React.ReactNode }) => {
    return (
        <EntityContainer
            header={<WorkflowsHeader />}
            search={<></>}
            pagination={<></>}
        >
            {children}
        </EntityContainer>
    );
}
