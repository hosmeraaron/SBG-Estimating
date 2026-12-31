import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { ProposalForm } from "./ProposalForm";

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AppShell title="Proposal" subtitle="Conditions, proposal header, and proposal footer.">
      <JobNav jobId={id} />
      <ProposalForm jobId={id} />
    </AppShell>
  );
}
