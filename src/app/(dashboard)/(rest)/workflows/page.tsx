import { WorkflowContainer, WorkflowList } from "@/features/workflows/components/workflows";
import { prefetchWorkflows } from "@/features/workflows/servers/prefetch";
import { requireAuth } from "@/lib/auth.utils";
import { HydrateClient } from "@/trpc/server";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

const Page = async()  =>{
    await  requireAuth()

    prefetchWorkflows()
    
    return(
       <WorkflowContainer>
         <HydrateClient>
            <ErrorBoundary fallback={<p>
                Error!
                </p>}>
                <Suspense   fallback={<p>
                    Loading....
                </p>}>
                    <WorkflowList/>
                </Suspense>
            </ErrorBoundary>
        </HydrateClient>
       </WorkflowContainer>
    )
}


export default Page;