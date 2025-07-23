import '@app/styles/main.scss';

import type { Metadata } from "next";
import { AuthProvider } from "@app/context/AuthContext";

export const metadata: Metadata = {
  title: "Charts Dashboard",
  description: "Technical assessment Full-Stack Next.js application",
  authors: [{ name: "Sonia Vargas Garrido" }],
  icons: {
    icon: "/assets/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <AuthProvider>
        <body>{children}</body>
      </AuthProvider>
    </html>
  );
}
