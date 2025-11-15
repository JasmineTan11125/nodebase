import { CredentialForm } from '@/features/credentials/compoents/credential'
import { requireAuth } from '@/lib/auth.utils'
import React from 'react'


const Page = async() => {
    await requireAuth()
  return (
    <div
    
    className='p-4 md:px-10 md:py-6 h-full'>
        <div className='mx-auto max-w-3xl w-full flex flex-col gap-y=8 h-full'>
                <CredentialForm/>
        </div>
    </div>
  )
}

export default Page



//httpe://localhost:300/credemtials/123