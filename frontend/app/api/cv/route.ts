import { apiFile } from "@/lib/api";

/* Opens a CV. Django decides who may see it: the employee their own (GET /api/cv), an admin anyone's
   (GET /api/cv?employee=ID). The file streams through here, so it never gets a public link. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("employee");
  if (id !== null && !/^\d+$/.test(id)) return text("No CV found.", 404);

  let res: Response;
  try {
    res = await apiFile(id ? `/admin/employees/${id}/cv/` : "/employee/profile/cv/");
  } catch {
    return text("The service is temporarily unavailable. Please try again shortly.", 503);
  }
  if (res.status === 404) return text("No CV found.", 404);
  if (!res.ok || !res.body) return text("You do not have access to this file. Please log in.", 403);

  const headers = new Headers({ "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
  for (const name of ["content-type", "content-disposition", "content-length"]) {
    const value = res.headers.get(name);
    if (value) headers.set(name, value);
  }
  return new Response(res.body, { headers });
}

function text(message: string, status: number) {
  return new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
