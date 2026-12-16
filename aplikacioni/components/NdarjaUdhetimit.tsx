"use client";

import { useState } from "react";

type Props = {
  id: number;
  nisja: string;
  destinacioni: string;
  ora: string;
};

export default function NdarjaUdhetimit({ id, nisja, destinacioni, ora }: Props) {
  const [message, setMessage] = useState("");

  async function shareTrip() {
    const url = new URL(`/udhetimi/${id}`, window.location.origin).toString();
    const title = `${nisja} → ${destinacioni}`;
    const text = `Udhëtim për në ${destinacioni} në orën ${ora}.`;

    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        setMessage("Udhëtimi u nda.");
        return;
      }

      await navigator.clipboard.writeText(`${text} ${url}`);
      setMessage("Lidhja u kopjua.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("Ndarja nuk u krye. Provo përsëri.");
    }
  }

  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row">
      <button
        type="button"
        onClick={shareTrip}
        className="rounded-xl border border-zinc-300 px-4 py-3 text-sm font-bold text-zinc-800 hover:border-blue-600 hover:text-blue-700"
      >
        Ndaj udhëtimin
      </button>
      <span className="sr-only" role="status" aria-live="polite">{message}</span>
    </div>
  );
}
