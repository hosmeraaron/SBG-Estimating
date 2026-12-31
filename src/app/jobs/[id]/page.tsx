import { AppShell } from "@/components/AppShell";
import { JobNav } from "@/components/JobNav";
import { pageIsSignedIn } from "@/lib/page-viewer";
import { JobInformationForm } from "./JobInformationForm";

export default async function JobInformationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  const { id } = await params;
  return (
    <AppShell title="Job Information" subtitle="Job details for this bid.">
      <JobNav jobId={id} />
      <JobInformationForm jobId={id} />
    </AppShell>
  );
}
