import { MyThreadPage } from "@/components/shared/PortalMessages";
import { requireUser } from "@/lib/auth";

export default async function Thread({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("employer");
  return <MyThreadPage role="employer" id={Number((await params).id)} />;
}
