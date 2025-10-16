// 'use client'

// import React from "react";
// import { useCreateWorkflow, useSuspenseWorkflows } from "../hooks/use-workflows";
// import { EnitytSearch, EntityContainer, EntityHeader, EntityPagination } from "@/components/entity-views";
// import { useUpgradeModel } from "../hooks/use-upgrade-modal";
// import {useRouter} from 'next/navigation'
// import { useWorkflowsParams } from "../hooks/use-workflows-params";
// import { useEntitySearch } from "../hooks/use-entity-search";


// export const WorkflowsSearch = () =>{

//     const [params, setParams] = useWorkflowsParams();
//     const {searchValue, onSearchChange} = useEntitySearch({
//         params,
//         setParams
//     })

//     return(
//         <EnitytSearch 
//         value={searchValue}
//          onChange={onSearchChange} 
//          placeholder="Search Workflows"/>
//     )
// }



// export const WorkflowList = () => {
//   const workflows = useSuspenseWorkflows();

//   console.log("Workflows data:", workflows.data);

//   return (
//     <div className="flex justify-center items-center">
//       <pre>{JSON.stringify(workflows.data, null, 2)}</pre>
//     </div>
//   );
// };


// export const WorkflowsHeader = ({ disabled }: { disabled?: boolean }) => {

//     const createWorkflow = useCreateWorkflow();
//     const router = useRouter()
//     const { handleError, model } = useUpgradeModel()

//     const handleCreate = () => {
//         createWorkflow.mutate(undefined, {
//             onSuccess:(data) =>{
//                 router.push(`/workflows/${data.id}`)
//             },


//             onError: (error) => {

//                 handleError(error)

//                 console.error(error)
//             }
//         })
//     }

//     return (
//         <>

//             {model}
//             <EntityHeader
//                 title="Workflows"
//                 description="Create and manage your workflows"
//                 onNew={handleCreate}
//                 newButtonLabel="New workflow"
//                 disabled={disabled}
//                 isCreating={createWorkflow.isPending}
//             />

//         </>
//     );
// }


// export const WorkflowsPagination =() =>{
//     const workflows = useSuspenseWorkflows();
//     const [params,setParams] = useWorkflowsParams()


//     return (
//         <EntityPagination

//         disabled={workflows.isFetched}
//         totalPages={workflows.data.totalPages}
//         page ={workflows.data.page}
//         onPageChange={(page => setParams({...params, page}))}
//         />
//     )
// }

// export const WorkflowContainer = ({ children }: { children: React.ReactNode }) => {
//     return (
//         <EntityContainer
//             header={<WorkflowsHeader />}
//             search={<WorkflowsSearch/>}
//             pagination={<WorkflowsPagination/>}
//         >
//             {children}
//         </EntityContainer>
//     );
// }



'use client'

import React from "react";
import { useCreateWorkflow, useSuspenseWorkflows } from "../hooks/use-workflows";
import { EntitySearch, EntityContainer, EntityHeader, EntityPagination } from "@/components/entity-views";
import { useUpgradeModel } from "../hooks/use-upgrade-modal";
import { useRouter } from 'next/navigation';
import { useWorkflowsParams } from "../hooks/use-workflows-params";
import { useEntitySearch } from "../hooks/use-entity-search";

// ------------------- Workflows Search -------------------
export const WorkflowsSearch = () => {
  const [params, setParams] = useWorkflowsParams();
  const { searchValue, onSearchChange } = useEntitySearch({ params, setParams });

  return (
    <EntitySearch
      value={searchValue}
      onChange={onSearchChange}
      placeholder="Search Workflows"
    />
  );
};

// ------------------- Workflows List -------------------
export const WorkflowList = () => {
  const workflows = useSuspenseWorkflows();

  return (
    <div className="flex justify-center items-center">
      <pre>{JSON.stringify(workflows.data, null, 2)}</pre>
    </div>
  );
};

// ------------------- Workflows Header -------------------
export const WorkflowsHeader = ({ disabled }: { disabled?: boolean }) => {
  const createWorkflow = useCreateWorkflow();
  const router = useRouter();
  const { handleError, model } = useUpgradeModel();

  const handleCreate = () => {
    createWorkflow.mutate(undefined, {
      onSuccess: (data) => {
        router.push(`/workflows/${data.id}`);
      },
      onError: (error) => {
        handleError(error);
        console.error(error);
      },
    });
  };

  return (
    <>
      {model && <div>{model}</div>}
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
};

// ------------------- Workflows Pagination -------------------
export const WorkflowsPagination = () => {
  const workflows = useSuspenseWorkflows();
  const [params, setParams] = useWorkflowsParams();

  return (
    <EntityPagination
      disabled={!workflows.isFetched}
      totalPages={workflows.data?.totalPages || 1}
      page={workflows.data?.page || 1}
      onPageChange={(page) => setParams({ ...params, page })}
    />
  );
};

// ------------------- Workflow Container -------------------
export const WorkflowContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <EntityContainer
      header={<WorkflowsHeader />}
      search={<WorkflowsSearch />}
      pagination={<WorkflowsPagination />}
    >
      {children}
    </EntityContainer>
  );
};
