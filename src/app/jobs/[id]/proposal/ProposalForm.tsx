"use client";

import { useEffect, useState } from "react";

const fields: Array<[string, string]> = [
  ["conditions", "Conditions"],
  ["proposal_header", "Proposal Header"],
  ["proposal_footer", "Proposal Footer"],
];

export function ProposalForm({ jobId }: { jobId: string }) {
  const [job, setJob] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    void fetch(`/api/jobs/${jobId}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("missing");
        const data = (await response.json()) as { job: Record<string, string> };
        setJob(data.job);
      })
      .catch(() => setError("Could not load the proposal."));
  }, [jobId]);

  if (!job) return <p className="meta">{error || "Loading proposal…"}</p>;

  return (
    <div className="panel">
      <p className="note">
        Proposal text was visible in SharpeSoft, but the full conditions were not captured as a
        complete file. These fields are shown as stored.
      </p>
      {fields.map(([key, label]) => (
        <div className="field" key={key} style={{ marginBottom: 12 }}>
          <label htmlFor={key}>{label}</label>
          <textarea id={key} value={job[key] ?? ""} readOnly />
        </div>
      ))}
      {error ? <span className="status-err">{error}</span> : null}
    </div>
  );
}
