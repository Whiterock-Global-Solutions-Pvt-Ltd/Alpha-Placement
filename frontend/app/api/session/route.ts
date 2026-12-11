import { getCurrentUser, HOME_PATH } from "@/lib/auth";

/* Who is logged in, for the website header: { user: { name, role, href } } or { user: null }.
   The header asks this from the browser, so public pages can stay cached and fast. */
export async function GET() {
  const user = await getCurrentUser().catch(() => null);
  return Response.json(
    { user: user ? { name: user.name, role: user.role, href: HOME_PATH[user.role] } : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
