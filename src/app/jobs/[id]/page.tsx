import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { JobInformationForm } from "./JobInformationForm";

export default async function JobInformationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell title="Job Information" subtitle="Job details for this bid.">
      <JobNav jobId={id} />
      <JobInformationForm jobId={id} />
    </AppShell>
  );
}
