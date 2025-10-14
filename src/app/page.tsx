

import { Button } from '@/components/ui/button';
import { requireAuth } from '@/lib/auth.utils'
import { caller } from '@/trpc/server';
import { LogoutButton } from './api/logout';

const Page = async () => {
  // await requireAuth();

  const data = await caller.getUsers()
  return (
    <div className='min-h-screen min-w-screen flex items-center justify-center'>
        protected server compoent
        <div >
          {JSON.stringify(data, null ,2)}
        </div>
          <LogoutButton/>
    </div>
  )
}

export default Page

