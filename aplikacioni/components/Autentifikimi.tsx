"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

export default function Autentifikimi({ children }: { children: ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
