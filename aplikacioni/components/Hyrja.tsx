"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Hyrja() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-sm text-zinc-500">Po ngarkohet...</span>;
  }

  if (session) {
    return (
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold"
      >
        Dil
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => signIn("github", { callbackUrl: "/panel" })}
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
    >
      Hyr me GitHub
    </button>
  );
}
