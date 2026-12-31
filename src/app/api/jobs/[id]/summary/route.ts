import { sql } from "@/lib/db";
import { formatAmount, parseAmount } from "@/lib/jobs";
import { privateJson, requireTeammate } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

function sumField(rows: Array<Record<string, string>>, field: string): {
  total: number;
  counted: number;
  skipped: number;
} {
  let total = 0;
  let counted = 0;
  let skipped = 0;
  for (const row of rows) {
    const amount = parseAmount(row[field] ?? "");
    if (amount === null) {
      if ((row[field] ?? "").trim() !== "") skipped += 1;
      continue;
    }
    total += amount;
    counted += 1;
  }
  return { total, counted, skipped };
}

export async function GET(request: Request, context: Ctx) {
  const viewer = await requireTeammate(request);
  if (viewer instanceof Response) return viewer;

  const { id } = await context.params;
  const jobId = Number(id);
  if (!Number.isInteger(jobId) || jobId < 1) {
    return privateJson({ error: "Invalid id" }, 400);
  }
  const bid = await sql<Record<string, string>>(
    "select total_cost, bid_total from bid_items where job_id = $1",
    [jobId],
  );
  const indirect = await sql<Record<string, string>>(
    "select total_cost, bid_total from indirect_items where job_id = $1",
    [jobId],
  );
  const prorate = await sql<Record<string, string>>(
    "select total_cost, bid_total from prorate_items where job_id = $1",
    [jobId],
  );
  const subs = await sql<Record<string, string>>(
    "select total_cost, listed_bid_amount from job_subcontractors where job_id = $1",
    [jobId],
  );

  const bidCost = sumField(bid, "total_cost");
  const bidPrice = sumField(bid, "bid_total");
  const indirectCost = sumField(indirect, "total_cost");
  const prorateCost = sumField(prorate, "total_cost");
  const subCost = sumField(subs, "total_cost");
  const subBid = sumField(subs, "listed_bid_amount");

  return privateJson({
    bidItems: bid.length,
    indirectItems: indirect.length,
    prorateItems: prorate.length,
    subcontractLines: subs.length,
    bidCost: formatAmount(bidCost.total),
    bidPrice: formatAmount(bidPrice.total),
    indirectCost: formatAmount(indirectCost.total),
    prorateCost: formatAmount(prorateCost.total),
    subcontractCost: formatAmount(subCost.total),
    subcontractBid: formatAmount(subBid.total),
    notes: [
      "Totals add only the amounts stored on this job.",
      "Company rate tables are not copied onto the job automatically.",
      "Blank amounts are left out of the sums.",
    ],
  });
}
