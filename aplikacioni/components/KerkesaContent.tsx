"use client";

import Link from "next/link";
import { useState } from "react";

export default function KerkesaContent({ id }: { id: string }) {
  const [sent, setSent] = useState(false);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-12">
      <Link href={`/udhetimi/${id}`} className="text-sm font-bold text-blue-700">← Kthehu te udhëtimi</Link>
      <section className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        {sent ? (
          <div role="status" className="text-center">
            <p className="text-4xl">✓</p>
            <h1 className="mt-3 text-2xl font-bold">Kërkesa u përgatit</h1>
            <p className="mt-3 text-zinc-600">
              Ky demo nuk ka ende rezervim real të databazës. Shoferi duhet ta konfirmojë kërkesën.
            </p>
            <Link href="/" className="mt-6 inline-block font-bold text-blue-700 underline">
              Shko te udhëtimet
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Kërkesë për vend</p>
            <h1 className="mt-3 text-3xl font-bold">Konfirmo udhëtimin #{id}</h1>
            <p className="mt-3 text-zinc-600">
              Kërkesa është demonstrative. Në prodhim do të ruhet në databazë pas hyrjes dhe verifikimit të shoferit.
            </p>
            <button
              type="button"
              onClick={() => setSent(true)}
              className="mt-8 w-full rounded-xl bg-blue-700 px-5 py-3 font-bold text-white"
            >
              Dërgo kërkesën
            </button>
          </>
        )}
      </section>
    </main>
  );
}
