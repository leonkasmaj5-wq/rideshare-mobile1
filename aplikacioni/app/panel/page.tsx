"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import Hyrja from "@/components/Hyrja";

export default function PanelPage() {
  const { data: session, status } = useSession();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">
      <nav className="mb-8 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-700">RideShare AAB</Link>
        <Hyrja />
      </nav>

      {status === "loading" ? (
        <p role="status">Po kontrollohet sesioni...</p>
      ) : session ? (
        <section className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Paneli</p>
          <h1 className="mt-3 text-3xl font-bold">Mirë se u ktheve, {session.user?.name ?? "përdorues"}</h1>
          <p className="mt-3 text-zinc-600">Menaxho udhëtimet dhe kërkesat nga ky panel.</p>
          <Link href="/" className="mt-6 inline-block rounded-xl bg-zinc-950 px-5 py-3 font-bold text-white">
            Shiko udhëtimet
          </Link>
        </section>
      ) : (
        <section className="rounded-3xl border border-zinc-200 bg-white p-6 text-center sm:p-8">
          <h1 className="text-3xl font-bold">Duhet hyrje</h1>
          <p className="mt-3 text-zinc-600">Hyr me GitHub për të hapur panelin.</p>
        </section>
      )}
    </main>
  );
}
