import { useTRPC } from "@/trpc/client";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";

/* 
Hook to fetch all workflows using suspense
*/
export const useSuspenseWorkflows = () => {
  const trpc = useTRPC();
  return useSuspenseQuery(trpc.workflow.getMany.queryOptions());
};

/* 
Hook to create a new Workflow
 */

export const useCreateWorkflow = () => {

  const querClient = useQueryClient();
  const trpc = useTRPC();

  return useMutation(
    trpc.workflow.create.mutationOptions({
      onSuccess: (data) => {
        toast.success(`workflow"${data.name}" created`);
        querClient.invalidateQueries(trpc.workflow.getMany.queryOptions());
      },
      onError: (error) => {
        toast.error(`Failed to create workflows: ${error.message}`);
      },
    })
  );
};
