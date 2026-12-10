import "server-only";
import { revalidatePath } from "next/cache";
import { ApiError } from "./api";
import { keep, type FormState } from "./form";

/** Run an API write; an API error becomes a message on the form (typed values are kept). */
export async function attempt(fn: () => Promise<unknown>, fd?: FormData): Promise<FormState | null> {
  try {
    await fn();
    return null;
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message, fields: fd ? keep(fd) : undefined };
    throw e;
  }
}

/** For buttons without a message area: ignore an API refusal (e.g. already changed), rethrow anything else. */
export async function quietly(fn: () => Promise<unknown>) {
  try {
    await fn();
  } catch (e) {
    if (!(e instanceof ApiError) || e.status >= 500) throw e;
  }
}

/** Refresh the admin area, both portals and the public pages that show job counts. */
export function refreshAll() {
  revalidatePath("/admin", "layout");
  revalidatePath("/employee", "layout");
  revalidatePath("/employer", "layout");
  revalidatePath("/jobs");
  revalidatePath("/");
}

export const idOf = (fd: FormData, name = "id") => Number(fd.get(name)) || 0;
