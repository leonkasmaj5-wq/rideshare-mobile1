import { getUdhetimet } from "@/lib/udhetimet";

type Udhëtim = {
  id: number;
  nisja: string;
  destinacioni: string;
  ora: string;
  vendtakimi: string;
  vende: number;
};

export async function GET() {
  try {
    const rows = await getUdhetimet();
    const trips = (rows as Udhëtim[]).map(
      ({ id, nisja, destinacioni, ora, vendtakimi, vende }) =>
        ({ id, nisja, destinacioni, ora, vendtakimi, vende }),
    );
    return Response.json({ trips }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Lista nuk mund të lexohet tani." }, { status: 503 });
  }
}
