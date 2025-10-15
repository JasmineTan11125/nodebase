import { requireAuth } from "@/lib/auth.utils";

const Page = async()  =>{

 await requireAuth()
 
    return(
        <p>Credientials
            
        </p>
    )
}


export default Page;