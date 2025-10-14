
import prisma from "@/lib/database"


const Page = async() => {

  const users = await prisma.user.findMany()

  return (
   <div className="min-h-screen min-w-screen flex justify-center items-center">

      {JSON.stringify(users)}
 
   </div>
  )
}

export default Page