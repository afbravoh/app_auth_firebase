"use client"

import { useAuth } from "@app/context/AuthContext";
import { Header } from "@components/Header";

export default function Dashboard() {
  const { user, logOut } = useAuth();

  return (
    <main>
      <Header />
      <h1>Dashboard</h1>
      <p>Welcome, <strong>{user?.email}</strong>!</p>
      <button
        onClick={logOut}
      >
        Sign Out
      </button>
    </main>
  );
}