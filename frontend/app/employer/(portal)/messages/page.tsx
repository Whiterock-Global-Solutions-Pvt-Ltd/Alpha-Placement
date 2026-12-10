import { MyMessagesPage } from "@/components/shared/PortalMessages";
import { requireUser } from "@/lib/auth";

export default async function Messages() {
  await requireUser("employer");
  return <MyMessagesPage role="employer" />;
}
