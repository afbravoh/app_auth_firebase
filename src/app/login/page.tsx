'use client';

import { useState, useTransition } from 'react';
import { auth, googleProvider } from '@/modules/auth/client';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { FirebaseError } from '@firebase/util';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const AUTH_ERROR_MESSAGES: Record<string, string> = {
    'auth/popup-blocked': 'Popup blocked by the browser.',
    'auth/popup-closed-by-user': 'Popup closed before completing sign-in.',
    'auth/network-request-failed': 'Network error during sign-in.',
    'auth/unauthorized-domain': 'Unauthorized domain for this Firebase project.'
  };

  const isFirebaseError = (e: unknown): e is FirebaseError => {
    return (
      !!e &&
      typeof e === 'object' &&
      'code' in e &&
      typeof (e as Record<string, unknown>).code === 'string'
    );
  };

  const toErrorMessage = (e: unknown): string => {
    if (isFirebaseError(e)) {
      return (
        AUTH_ERROR_MESSAGES[e.code] ?? e.message ?? 'Authentication error.'
      );
    }
    if (e instanceof Error) return e.message;
    try {
      return JSON.stringify(e);
    } catch {
      return 'Unexpected error during sign-in.';
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      const { user } = await signInWithPopup(auth, googleProvider);
      const idToken = await user.getIdToken(/* forceRefresh? false */);

      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken })
      });

      if (!res.ok) throw new Error('Failed to create session');
      startTransition(() => router.push('/protected/dashboard'));
    } catch (err: unknown) {
      setError(toErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    await fetch('/api/auth/session', { method: 'DELETE' });
    await signOut(auth);
  };

  return (
    <main className='min-h-screen flex items-center justify-center bg-gray-50 p-6'>
      <div className='w-full max-w-md rounded-2xl bg-white shadow p-8'>
        <h1 className='text-2xl font-semibold tracking-tight'>Sign in</h1>
        <p className='text-sm text-gray-500 mt-1'>
          Use your Google account to access the dashboard.
        </p>

        <button
          onClick={handleGoogle}
          disabled={loading || isPending}
          className='mt-6 w-full rounded-xl border px-4 py-2 font-medium hover:bg-gray-50 disabled:opacity-60'
          aria-busy={loading || isPending}
        >
          {loading || isPending ? 'Signing in…' : 'Continue with Google'}
        </button>

        {error && (
          <div
            role='alert'
            className='mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'
          >
            {error}
          </div>
        )}

        <div className='mt-6'>
          <button
            onClick={handleClear}
            className='text-xs text-gray-500 underline underline-offset-4'
          >
            Clear local auth (dev)
          </button>
        </div>

        <p className='mt-6 text-xs text-gray-400'>
          By continuing you accept session cookies for authentication.
        </p>
      </div>
    </main>
  );
}
