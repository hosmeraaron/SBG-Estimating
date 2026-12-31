"use client";

import { useEffect, useState } from "react";

type Summary = {
  bidItems: number;
  indirectItems: number;
  prorateItems: number;
  subcontractLines: number;
  bidCost: string;
  bidPrice: string;
  indirectCost: string;
  prorateCost: string;
  subcontractCost: string;
  subcontractBid: string;
  notes: string[];
};

export function SummaryClient({ jobId }: { jobId: string }) {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    void fetch(`/api/jobs/${jobId}/summary`)
      .then(async (response) => {
        if (!response.ok) throw new Error("failed");
        setSummary((await response.json()) as Summary);
      })
      .catch(() => setError("Could not load the summary."));
  }, [jobId]);

  if (!summary) return <p className="meta">{error || "Loading summary…"}</p>;

  const cards = [
    ["Bid items", String(summary.bidItems)],
    ["Bid item cost", summary.bidCost],
    ["Bid item price", summary.bidPrice],
    ["Indirect items", String(summary.indirectItems)],
    ["Indirect cost", summary.indirectCost],
    ["Prorate items", String(summary.prorateItems)],
    ["Prorate cost", summary.prorateCost],
    ["Subcontract lines", String(summary.subcontractLines)],
    ["Subcontract cost", summary.subcontractCost],
    ["Listed subcontract bid", summary.subcontractBid],
  ];

  return (
    <div>
      <div className="stats">
        {cards.map(([label, value]) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <ul>
        {summary.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
