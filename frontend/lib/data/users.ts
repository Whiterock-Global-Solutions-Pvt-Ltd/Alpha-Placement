import "server-only";
import { api } from "../api";
import type { UserStatus } from "../constants";

/* Admin actions on any employee or employer account. Admin accounts are protected by the API. */

export async function setUserStatus(id: number, status: UserStatus) {
  await api(`/admin/users/${id}/status/`, { method: "POST", body: { status } });
}

export async function deleteUser(id: number) {
  await api(`/admin/users/${id}/`, { method: "DELETE" });
}
