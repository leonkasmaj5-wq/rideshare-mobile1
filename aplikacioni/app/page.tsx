"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Hyrja from "@/components/Hyrja";
import KartaUdhetimi, { Udhëtim } from "@/components/KartaUdhetimi";

export default function Home() {
  const [trips, setTrips] = useState<Udhëtim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTrips() {
      try {
        const response = await fetch("/api/udhetimet", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Dështoi ngarkimi");
        setTrips(data.trips);
      } catch {
        setError("Lista nuk u ngarkua. Provo të rifreskosh faqen.");
      } finally {
        setLoading(false);
      }
    }
    loadTrips();
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
      <nav className="mb-10 flex items-center justify-between" aria-label="Navigimi kryesor">
        <Link href="/" className="text-xl font-bold tracking-tight text-blue-700">
          RideShare AAB
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/offline.html" className="text-sm font-semibold text-zinc-600">
            Offline
          </Link>
          <Hyrja />
        </div>
      </nav>

      <section className="mb-8 max-w-2xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
          Udhëtim i sigurt
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
          Gjej udhëtimin tënd
        </h1>
        <p className="mt-4 text-lg text-zinc-600">
          Zgjidh një udhëtim nga lista dhe shiko detajet përpara kërkesës së vendit.
        </p>
      </section>

      {loading && (
        <p role="status" className="rounded-2xl border border-zinc-200 p-6 text-zinc-600">
          Po ngarkohen udhëtimet...
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          {error}
        </p>
      )}
      {!loading && !error && trips.length === 0 && (
        <p className="rounded-2xl border border-zinc-200 p-6 text-zinc-600">
          Nuk ka udhëtime të publikuara për momentin.
        </p>
      )}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Udhëtimet e disponueshme">
        {trips.map((trip) => (
          <KartaUdhetimi key={trip.id} trip={trip} />
        ))}
      </section>
    </main>
  );
}
