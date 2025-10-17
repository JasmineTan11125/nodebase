import { useTRPC } from "@/trpc/client";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useWorkflowsParams } from "./use-workflows-params";

/* 
Hook to fetch all workflows using suspense
*/
export const useSuspenseWorkflows = () => {
  const trpc = useTRPC();
  const [params] = useWorkflowsParams()

  return useSuspenseQuery(trpc.workflow.getMany.queryOptions(params));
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
        querClient.invalidateQueries(trpc.workflow.getMany.queryOptions({
          
        }));
      },
      onError: (error) => {
        toast.error(`Failed to create workflows: ${error.message}`);
      },
    })
  );
};


/* 
Hooks to remove a worfflow

*/

export const usearemoveWorkflow =() =>{
  const trpc = useTRPC()
  const querClient = useQueryClient()


  return useMutation(
    trpc.workflow.remove.mutationOptions({
      onSuccess:(data) =>{
        toast.success(`Workflow "${data.name}"removed`)
        querClient.invalidateQueries(trpc.workflow.getMany.queryOptions({}));
        querClient.invalidateQueries(
          trpc.workflow.getOne.queryFilter({id:data.id}),
        )
      }
    })
  )
}

/* 

  hook to fetch a single workflow using suspense

*/


export const useSuspenseWorkflow =(id:string) =>{
  const trpc = useTRPC();
  return useSuspenseQuery(trpc.workflow.getOne.queryOptions({
      id
  }))
}




// export const useUpdateWorkflowName = () => {

//   const querClient = useQueryClient();
//   const trpc = useTRPC();

//   return useMutation(
//     trpc.workflow.updateName.mutationOptions({
//       onSuccess: (data) => {
//         toast.success(`workflow"${data.name}" Updated`);
//         querClient.invalidateQueries(trpc.workflow.getMany.queryOptions({
          
//         }));
//         querClient.invalidateQueries(trpc.workflow.getOne.queryOptions({
//           id: data.id
//         }));
//       },
//       onError: (error) => {
        
//         toast.error(`Failed to update workflows: ${error.message}`);
//       },
//     })
//   );
// };


export const useUpdateWorkflowName = () => {
  const queryClient = useQueryClient();
  const trpc = useTRPC();

  return useMutation(
    trpc.workflow.updateName.mutationOptions({
      onSuccess: (data) => {
        toast.success(`Workflow "${data.name}" updated`);
        queryClient.invalidateQueries(trpc.workflow.getMany._def);
        queryClient.invalidateQueries(trpc.workflow.getOne.queryOptions({ id: data.id }));
      },
      onError: (error) => {
        toast.error(`Failed to update workflow: ${error.message}`);
      },
    })
  );
};
