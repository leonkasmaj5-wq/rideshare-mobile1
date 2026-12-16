import { Suspense } from "react";
import KerkesaContent from "@/components/KerkesaContent";

export const instant = false;

export default async function Kerkesa(props: PageProps<"/udhetimi/[id]/kerkesa">) {
  const { id } = await props.params;
  return (
    <Suspense fallback={<main className="mx-auto max-w-2xl px-5 py-12">Po hapet kërkesa...</main>}>
      <KerkesaContent id={id} />
    </Suspense>
  );
}
