import Link from "next/link";
import NdarjaUdhetimit from "@/components/NdarjaUdhetimit";

export type Udhëtim = {
  id: number;
  nisja: string;
  destinacioni: string;
  ora: string;
  vendtakimi: string;
  vende: number;
};

export default function KartaUdhetimi({ trip }: { trip: Udhëtim }) {
  return (
    <article className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          {trip.vende} vende
        </span>
        <time className="text-lg font-bold text-zinc-950">{trip.ora}</time>
      </div>
      <h2 className="text-xl font-bold text-zinc-950">
        {trip.nisja} <span className="text-blue-600">→</span> {trip.destinacioni}
      </h2>
      <p className="mt-2 text-sm text-zinc-600">Takimi: {trip.vendtakimi}</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <Link
          href={`/udhetimi/${trip.id}`}
          className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-blue-700"
        >
          Shiko udhëtimin
        </Link>
        <NdarjaUdhetimit
          id={trip.id}
          nisja={trip.nisja}
          destinacioni={trip.destinacioni}
          ora={trip.ora}
        />
      </div>
    </article>
  );
}
