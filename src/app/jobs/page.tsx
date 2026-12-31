import { AppShell } from "@/components/AppShell";
import { pageIsSignedIn } from "@/lib/page-viewer";
import { JobsClient } from "./JobsClient";

export default async function JobsPage() {
  if (!(await pageIsSignedIn())) {
    return <p>Sign in to open the estimating app.</p>;
  }
  return (
    <AppShell title="Jobs" subtitle="Open a job to continue the bid.">
      <JobsClient />
    </AppShell>
  );
}
