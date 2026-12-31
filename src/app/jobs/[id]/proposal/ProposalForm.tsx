"use client";

import { useEffect, useState } from "react";

const fields: Array<[string, string]> = [
  ["conditions", "Conditions"],
  ["proposal_header", "Proposal Header"],
  ["proposal_footer", "Proposal Footer"],
];

export function ProposalForm({ jobId }: { jobId: string }) {
  const [job, setJob] = useState<Record<string, string> | null>(null);
  const [status, setStatus] = useState("");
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

  async function save() {
    if (!job) return;
    const response = await fetch(`/api/jobs/${jobId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        conditions: job.conditions ?? "",
        proposal_header: job.proposal_header ?? "",
        proposal_footer: job.proposal_footer ?? "",
      }),
    });
    if (!response.ok) {
      setError("Save failed.");
      return;
    }
    setStatus("Saved");
    setError("");
  }

  if (!job) return <p className="meta">{error || "Loading proposal…"}</p>;

  return (
    <div className="panel">
      <p className="note">
        Proposal text was visible in SharpeSoft, but the full conditions were not captured as a
        complete file. These fields start blank so the team can enter the job text.
      </p>
      {fields.map(([key, label]) => (
        <div className="field" key={key} style={{ marginBottom: 12 }}>
          <label htmlFor={key}>{label}</label>
          <textarea
            id={key}
            value={job[key] ?? ""}
            onChange={(event) => setJob({ ...job, [key]: event.target.value })}
          />
        </div>
      ))}
      <button className="btn primary" type="button" onClick={() => void save()}>
        Save proposal
      </button>
      {status ? <span className="status-ok"> {status}</span> : null}
      {error ? <span className="status-err"> {error}</span> : null}
    </div>
  );
}
