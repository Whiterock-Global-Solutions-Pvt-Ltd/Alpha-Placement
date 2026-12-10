import { NewThreadPage } from "@/components/shared/PortalMessages";
import { requireUser } from "@/lib/auth";

export default async function NewMessage({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  await requireUser("employee");
  return <NewThreadPage role="employee" jobId={Number((await searchParams).job) || undefined} />;
}
