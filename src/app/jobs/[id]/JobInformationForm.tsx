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

  if (!job) return <p className="meta">{error || "Loading job…"}</p>;

  return (
    <div className="panel">
      <div className="form-grid">
        {fields.map(([key, label]) => (
          <div className="field" key={key} style={key === "description" ? { gridColumn: "1 / -1" } : undefined}>
            <label htmlFor={key}>{label}</label>
            <input id={key} value={job[key] ?? ""} readOnly />
          </div>
        ))}
      </div>
      {error ? <p className="status-err">{error}</p> : null}
    </div>
  );
}
