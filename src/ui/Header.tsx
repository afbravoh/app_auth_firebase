'use client';

import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/modules/auth/client';
import { Button } from './Button';

type Props = {
  title: string;
};

export function Header({ title }: Props) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
      await signOut(auth);
      router.push('/login');
    } catch (err) {
      console.error('Error closing session', err);
    }
  };

  return (
    <header className='flex items-center justify-between border-b bg-white px-6 py-3 shadow-sm'>
      <h1 className='text-lg font-semibold text-gray-900'>{title}</h1>
      <Button
        variant='secondary'
        size='sm'
        onClick={handleLogout}
      >
        Logout
      </Button>
    </header>
  );
}
