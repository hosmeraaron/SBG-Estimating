"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Job = {
  id: number;
  job_number: string;
  bid_date: string;
  bid_time: string;
  description: string;
  job_status: string;
  job_type: string;
  owner_agency: string;
  estimator: string;
  bid_location: string;
  project_number: string;
  owner_name: string;
};

export function JobsClient() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch("/api/jobs");
    if (!response.ok) {
      setError("Could not load jobs.");
      return;
    }
    const data = (await response.json()) as { jobs: Job[] };
    setJobs(data.jobs);
  }

  useEffect(() => {
    void load();
  }, []);

  async function createJob() {
    const response = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        job_number: "",
        description: "New job",
        job_status: "ACTIVE",
        company_office: "SBG",
        company_office_name: "South Bay Grading",
      }),
    });
    if (!response.ok) {
      setError("Could not create a job.");
      return;
    }
    const data = (await response.json()) as { job: Job };
    window.location.href = `/jobs/${data.job.id}`;
  }

  return (
    <div>
      <div className="toolbar">
        <button className="btn primary" type="button" onClick={() => void createJob()}>
          New job
        </button>
        <span className="meta">{jobs.length} jobs</span>
        {error ? <span className="status-err">{error}</span> : null}
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Job #</th>
              <th>Date</th>
              <th>Time</th>
              <th>Description</th>
              <th>Status</th>
              <th>Job Type</th>
              <th>Owner/Agency</th>
              <th>Estimator</th>
              <th>Bid Location</th>
              <th>Project #</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td style={{ padding: "8px" }}>
                  <Link href={`/jobs/${job.id}`}>{job.job_number || "—"}</Link>
                </td>
                <td style={{ padding: "8px" }}>{job.bid_date}</td>
                <td style={{ padding: "8px" }}>{job.bid_time}</td>
                <td style={{ padding: "8px" }}>
                  <Link href={`/jobs/${job.id}`}>{job.description}</Link>
                </td>
                <td style={{ padding: "8px" }}>{job.job_status}</td>
                <td style={{ padding: "8px" }}>{job.job_type}</td>
                <td style={{ padding: "8px" }}>{job.owner_agency}</td>
                <td style={{ padding: "8px" }}>{job.estimator}</td>
                <td style={{ padding: "8px" }}>{job.bid_location}</td>
                <td style={{ padding: "8px" }}>{job.project_number}</td>
                <td style={{ padding: "8px" }}>{job.owner_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
