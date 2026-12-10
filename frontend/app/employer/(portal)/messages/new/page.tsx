import { NewThreadPage } from "@/components/shared/PortalMessages";
import { requireUser } from "@/lib/auth";

export default async function NewMessage({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  await requireUser("employer");
  return <NewThreadPage role="employer" jobId={Number((await searchParams).job) || undefined} />;
}
