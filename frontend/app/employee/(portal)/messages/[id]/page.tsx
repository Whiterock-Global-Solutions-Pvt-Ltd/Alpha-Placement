import { MyThreadPage } from "@/components/shared/PortalMessages";
import { requireUser } from "@/lib/auth";

export default async function Thread({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("employee");
  return <MyThreadPage role="employee" id={Number((await params).id)} />;
}
