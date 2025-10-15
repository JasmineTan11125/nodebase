import { requireAuth } from "@/lib/auth.utils";

const Page = async()  =>{
    await  requireAuth
    return(
        <p>Wrokflows</p>
    )
}


export default Page;