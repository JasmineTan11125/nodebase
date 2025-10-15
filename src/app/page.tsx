
"use client"

import { Button } from '@/components/ui/button';

import { LogoutButton } from './api/logout';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTRPC } from '@/trpc/client';
import { toast } from 'sonner';

const Page =  () => {

const trpc = useTRPC()

const queryClient = useQueryClient();
  const {data} = useQuery(trpc.getWorkflows.queryOptions())

  const testAi = useMutation(trpc.testAi.mutationOptions(
    {
      onSuccess: () =>{
        toast.success("AI Job queued")
    },
    onError:() =>{
      toast.error("Something went to wrong")
    }
    }
  ))


  const create = useMutation(trpc.createWorkflow.mutationOptions({
    onSuccess: () =>{
        toast.success("Job queued")
    }
  }))

  return (
    <div className='min-h-screen min-w-screen flex  flex-col items-center justify-center gap-y-2'>
        protected server compoent
        <div >
          {JSON.stringify(data, null ,2)}
        </div>

        <Button disabled={testAi.isPending} onClick={() => testAi.mutate()}>
            Test Ai
        </Button>

      <Button onClick={() => create.mutate()}>
        Create workflow
      </Button>


          <LogoutButton/>
    </div>
  )
}

export default Page

