import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { SummaryClient } from "./SummaryClient";

export default async function SummaryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AppShell title="Summary" subtitle="Totals from the lines stored on this job.">
      <JobNav jobId={id} />
      <SummaryClient jobId={id} />
    </AppShell>
  );
}
