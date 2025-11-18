"use client";

import { formatDistanceToNow} from "date-fns";
import {
  useRemoveWorkflow,
  useCreateWorkflow,
  useSuspenseWorkflows,
} from "../hooks/use-workflows";
import {
  EntitySearch,
  EntityContainer,
  EntityHeader,
  EntityPagination,
  LoadingView,
  ErrorView,
  EmptyView,
  EntityList,
  EntityItem,
} from "@/components/entity-views";
import { useUpgradeModel } from "../hooks/use-upgrade-modal";
import { useRouter } from "next/navigation";
import { useWorkflowsParams } from "../hooks/use-workflows-params";
import { useEntitySearch } from "../hooks/use-entity-search";
import { Workflow } from "../../../../prisma/prisma/generated"
import { WorkflowIcon } from "lucide-react";

// ------------------- Workflows Search -------------------
export const WorkflowsSearch = () => {
  const [params, setParams] = useWorkflowsParams();
  const { searchValue, onSearchChange } = useEntitySearch({
    params,
    setParams,
  });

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
    <EntityList
      items={workflows.data.items}
      getKey={(workflow) => workflow.id}
      renderItem={(workflow) => <WorkflowItem data={workflow} />}
      emptyView={<WorkflowsEmpty />}
    />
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
export const WorkflowContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {


  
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

export const WorkflowLoader = () => {
  return <LoadingView message="Loading workflows....." />;
};

export const WorkflowsError = () => {
  return <ErrorView message="Error Loading Workflows" />;
};

export const WorkflowsEmpty = () => {
  const createWorkflow = useCreateWorkflow();
  const { handleError, model } = useUpgradeModel();

  const router = useRouter();

  const handleCreate = () => {
    createWorkflow.mutate(undefined, {
      onError: (error) => {
        handleError(error);
      },
      onSuccess: (data) => {
        router.push(`/workflows/${data.id}`);
      },
    });
  };

  return (
    <>
      {model}
      <EmptyView
        onNew={handleCreate}
        message="You haven't created any workflows   yet. Get started by creating Your fist workflow"
      />
    </>
  );
};

export const WorkflowItem = ({ data }: { data: Workflow }) => {

  const removeWorkflow= useRemoveWorkflow()

  const handleRemove =() =>{
    removeWorkflow.mutate({id: data.id})
  }


  return (
    <EntityItem
      href={`/workflows/${data.id}`}
      title={data.name}
      subtitle={<>
      Updated {formatDistanceToNow(data.updatedAt,{
        addSuffix:true
      })} {" "}
      &bull; Created {" "}
      {formatDistanceToNow(data.createdAt,{ addSuffix: true})}
      </>}
      image={
        <div className="size-8 flex items-center justify-center">
          <WorkflowIcon className="size-5 text-muted-foreground" />
        </div>
      }
      onRemove={handleRemove}
      isRemoving={removeWorkflow.isPending}
    />
  );
};
