"use client";

import { useEffect, useState } from "react";

const fields: Array<[string, string]> = [
  ["job_number", "Job Number"],
  ["bid_date", "Bid Date"],
  ["bid_time", "Bid Time"],
  ["description", "Job Name / Description"],
  ["job_type", "Job Type"],
  ["bid_location", "Bid Location"],
  ["project_number", "Project Number"],
  ["estimator", "Estimator"],
  ["company_office", "Company Office"],
  ["company_office_name", "Company Office Name"],
  ["job_status", "Job Status"],
  ["owner_agency", "Owner / Agency"],
  ["owner_name", "Owner"],
  ["created_label", "Job Created"],
];

export function JobInformationForm({ jobId }: { jobId: string }) {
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
      .catch(() => setError("Could not load the job."));
  }, [jobId]);

  async function save() {
    if (!job) return;
    setStatus("Saving…");
    const response = await fetch(`/api/jobs/${jobId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    if (!response.ok) {
      setError("Save failed.");
      setStatus("");
      return;
    }
    setError("");
    setStatus("Saved");
  }

  if (!job) return <p className="meta">{error || "Loading job…"}</p>;

  return (
    <div className="panel">
      <div className="form-grid">
        {fields.map(([key, label]) => (
          <div className="field" key={key} style={key === "description" ? { gridColumn: "1 / -1" } : undefined}>
            <label htmlFor={key}>{label}</label>
            <input
              id={key}
              value={job[key] ?? ""}
              onChange={(event) => setJob({ ...job, [key]: event.target.value })}
            />
          </div>
        ))}
      </div>
      <div className="toolbar" style={{ marginTop: 14 }}>
        <button className="btn primary" type="button" onClick={() => void save()}>
          Save job information
        </button>
        {status ? <span className="status-ok">{status}</span> : null}
        {error ? <span className="status-err">{error}</span> : null}
      </div>
    </div>
  );
}
