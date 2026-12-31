import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { pageIsSignedIn } from "@/lib/page-viewer";
import { ProposalForm } from "./ProposalForm";

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell title="Proposal" subtitle="Conditions, proposal header, and proposal footer.">
      <JobNav jobId={id} />
      <ProposalForm jobId={id} />
    </AppShell>
  );
}
