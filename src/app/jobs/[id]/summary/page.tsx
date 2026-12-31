import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { pageIsSignedIn } from "@/lib/page-viewer";
import { SummaryClient } from "./SummaryClient";

export default async function SummaryPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell title="Summary" subtitle="Totals from the lines stored on this job.">
      <JobNav jobId={id} />
      <SummaryClient jobId={id} />
    </AppShell>
  );
}
