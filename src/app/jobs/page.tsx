import { AppShell } from "@/components/AppShell";
import { JobsClient } from "./JobsClient";

export default function JobsPage() {
  return (
    <AppShell title="Jobs" subtitle="Open a job to continue the bid.">
      <JobsClient />
    </AppShell>
  );
}
