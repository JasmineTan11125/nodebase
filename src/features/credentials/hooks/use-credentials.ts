import { useTRPC } from "@/trpc/client";
import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useCredentialsParams } from "./use-credentials-params";
import { CredentialType } from "../../../../prisma/prisma/generated"

/* 
Hook to fetch all credentials using suspense
*/
export const useSuspenseCredentials = () => {
  const trpc = useTRPC();
  const [params] = useCredentialsParams()

  return useSuspenseQuery(trpc.credentials.getMany.queryOptions(params));
};

/* 
Hook to create a new credentials
 */

export const useCreateCredential= () => {
  const queryClient = useQueryClient()
  const trpc = useTRPC();


  return useMutation(
    trpc.credentials.create.mutationOptions({
      onSuccess: (data) => {
        toast.success(`Credential "${data.name}" created`);
        queryClient.invalidateQueries(trpc.credentials.getMany.queryOptions({}));
      },
      onError: (error) => {
        toast.error(`Failed to create credentails
          : ${error.message}`);
      },
    })
  );
};

export const useRemoveCredential = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.credentials.remove.mutationOptions({
      onSuccess: (data) => {
        toast.success(`Credentials "${data.name}" removed`);
        queryClient.invalidateQueries(trpc.credentials.getMany.queryOptions({}));
        
      },
      onError: (error) => {
        toast.error(`Failed to remove Credentials: ${error.message}`);
      },
    })
  );
};

/* 

  hook to fetch a single credentials using suspense

*/


export const useSuspenseCredential =(id:string) =>{
  const trpc = useTRPC();
  return useSuspenseQuery(trpc.credentials.getOne.queryOptions({
      id
  }))
}






export const useUpdateCredentials = () => {
  const queryClient = useQueryClient();
  const trpc = useTRPC();

  return useMutation(
    trpc.credentials.update.mutationOptions({
      onSuccess: (data) => {
        toast.success(`Credentials "${data.name}" saved`);
        queryClient.invalidateQueries(trpc.credentials.getMany.queryOptions({}));
        queryClient.invalidateQueries(trpc.credentials.getOne.queryOptions({ id: data.id }));
      },
      onError: (error) => {
        toast.error(`Failed to save credentials: ${error.message}`);
      },
    })
  );
};



/* Hook to fetch credentials by type */

export const useCredentailsByType =(type: CredentialType) =>{
  const trpc = useTRPC()
  return useQuery(trpc.credentials.getByType.queryOptions({type}))
}