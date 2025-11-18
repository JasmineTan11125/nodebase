"use client";

import { formatDistanceToNow} from "date-fns";
import {
 useSuspenseExecutions
} from "../hooks/use-executions";
import {
  EntityContainer,
  EntityHeader,
  EntityPagination,
  LoadingView,
  ErrorView,
  EmptyView,
  EntityList,
  EntityItem,
} from "@/components/entity-views";

import { useRouter } from "next/navigation";
import { useExecutionsParams } from "../hooks/use-executions-params";

import { Execution, ExecutionStatus } from "../../../../prisma/prisma/generated"


import { CheckCircleIcon, ClockIcon, Loader2Icon, XCircleIcon } from "lucide-react";




// ------------------- Executions List -------------------
export const ExecutionsList = () => {
  const executions = useSuspenseExecutions();

  return (
    <EntityList
      items={executions.data.items}
      getKey={(execution) => execution.id}
      renderItem={(execution) => <ExecutionsItem data={execution} />}
      emptyView={<ExecutionsEmpty />}
    /> 
  );
};

// ------------------- Executions Header -------------------
export const ExecutionsHeader = ({ disabled }: { disabled?: boolean }) => {

  return (
    <>
      <EntityHeader
        title="Executions"
        description="View your workflow execution history"
       
        
      />
    </>
  );
};

// ------------------- Executions Pagination -------------------
export const ExecutionsPagination = () => {
  const executions = useSuspenseExecutions();
  const [params, setParams] = useExecutionsParams();
  

  return (
    <EntityPagination
  disabled={!executions.isFetched}
  totalPages={executions.data?.totalPages || 1}
  page={executions.data?.page || 1}
  onPageChange={(page) => setParams({ ...params, page })}
/>

  );
};

// ------------------- Workflow Container -------------------
export const ExecutionsContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
 
  return (
    <EntityContainer
      header={<ExecutionsHeader />}
      
      pagination={<ExecutionsPagination />}
    >
      {children}
    </EntityContainer>
  );
};

export const ExecutionsLoading = () => {
  return <LoadingView message="Loading Executions....." />;
};

export const ExecutionsError = () => {
  return <ErrorView message="Error Loading Executions" />;
};

export const ExecutionsEmpty = () => {



  const router = useRouter();

  const handleCreate = () => {
  
      router.push(`/executions/new`);
      
    }


  return (
    <>
   
      <EmptyView
        onNew={handleCreate}
        message="You haven't created any Executions  yet. Get started by creating Your fist workflow"
      />
    </>
  );
};


const getStatusIcon = (status: ExecutionStatus) =>{
  switch (status) {
    case ExecutionStatus.SUCCESS:
      return <CheckCircleIcon className="size-5 text-green-600"/>
    case ExecutionStatus.FAILED:
      return <XCircleIcon className="size-5 text-red-600"/>
    case ExecutionStatus.RUNNING:
      return <Loader2Icon className="size-5 text-blue-600 animate-spin" />

      default:
        return <ClockIcon className="size-5 text-muted-foreground"/>
  }
}


const formatStatus =(status: ExecutionStatus) =>{
  return status.charAt(0) + status.slice(1).toLowerCase()
}
export const ExecutionsItem = ({ data }: { data: Execution & {
  workflow:{
    id: string;
    name: string
  }
}
}) => {

  const duration = data.completedAt? Math.round(
    (new Date(data.completedAt).getTime() - new Date(data.startedAt).getTime())/1000
  ) : null

  const subtitle =(
    <>
    
      {data.workflow.name} &bull; Started {" "}
      {formatDistanceToNow(data.startedAt, {addSuffix: true})}
      {duration !== null && <> &bull; Took {duration}s</>}
    </>
  )


  return (
    <EntityItem
      href={`/executions/${data.id}`}
      title={formatStatus(data.status)}
      subtitle={subtitle}
      image={
        <div className="size-8 flex items-center justify-center">
            {getStatusIcon(data.status)}
        </div>
      }
    />
  );
};
