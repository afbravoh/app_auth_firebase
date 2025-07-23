'use client';

import { useAuth } from '@app/context/AuthContext';
import { Spinner } from "@components/ui/Spinner";
import Login from '@app/login/page';
import Dashboard from '@app/dashboard/page';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Spinner />
  }

  if (!user) {
    return <Login />;
  }

  return <Dashboard />;
}