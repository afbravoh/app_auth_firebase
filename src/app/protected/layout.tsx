import { ReactNode } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { adminAuth } from '@/modules/auth/admin';
import { Header } from '@/ui/Header';

export const runtime = 'nodejs';

export default async function ProtectedLayout({
  children
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value;

  if (!session) {
    redirect('/login');
  }

  try {
    await adminAuth.verifySessionCookie(session, true);
  } catch {
    redirect('/login');
  }

  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      <Header title='Dashboard' />
      <main className='flex-1 p-6'>{children}</main>
    </div>
  );
}
