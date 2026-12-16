"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Udhëtim } from "@/components/KartaUdhetimi";

export default function Page() {
  const [trip, setTrip] = useState<Udhëtim | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentId = window.location.pathname.split("/").filter(Boolean)[1] ?? "";
    async function loadTrip() {
      try {
        const response = await fetch("/api/udhetimet", { cache: "no-store" });
        const data = await response.json();
        if (response.ok) {
          setTrip(data.trips.find((item: Udhëtim) => String(item.id) === currentId) ?? null);
        }
      } finally {
        setLoading(false);
      }
    }
    loadTrip();
  }, []);

  if (loading) {
    return <main className="mx-auto max-w-3xl px-5 py-16">Po ngarkohet udhëtimi...</main>;
  }

  if (!trip) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-bold">Udhëtimi nuk u gjet</h1>
        <Link className="mt-5 inline-block text-blue-700 underline" href="/">
          Kthehu te lista
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12">
      <Link href="/" className="text-sm font-bold text-blue-700">← Të gjitha udhëtimet</Link>
      <article className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Detajet e udhëtimit</p>
            <h1 className="mt-3 text-3xl font-bold text-zinc-950 sm:text-4xl">
              {trip.nisja} <span className="text-blue-600">→</span> {trip.destinacioni}
            </h1>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
            {trip.vende} vende
          </span>
        </div>
        <dl className="mt-8 grid gap-4 border-t border-zinc-100 pt-6 sm:grid-cols-2">
          <div><dt className="text-sm text-zinc-500">Ora</dt><dd className="mt-1 text-lg font-bold">{trip.ora}</dd></div>
          <div><dt className="text-sm text-zinc-500">Vendtakimi</dt><dd className="mt-1 text-lg font-bold">{trip.vendtakimi}</dd></div>
        </dl>
        <Link
          href={`/udhetimi/${trip.id}/kerkesa`}
          className="mt-8 inline-flex w-full justify-center rounded-xl bg-blue-700 px-5 py-3 font-bold text-white"
        >
          Vazhdo me kërkesën
        </Link>
      </article>
    </main>
  );
}
