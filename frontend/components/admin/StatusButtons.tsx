import { ConfirmButton } from "../shared/PortalNav";

/* A row of small buttons that each post one status to an admin action. */
export default function StatusButtons({ action, id, current, options, confirm }: {
  action: (fd: FormData) => Promise<void>;
  id: number;
  current?: string;
  options: { value: string; label: string; danger?: boolean }[];
  confirm?: Record<string, string>;
}) {
  return (
    <form action={action} className="status-buttons">
      <input type="hidden" name="id" value={id} />
      {options.filter((o) => o.value !== current).map((o) =>
        confirm?.[o.value] ? (
          <ConfirmButton key={o.value} name="status" value={o.value} message={confirm[o.value]} className={`link-btn${o.danger ? " danger" : ""}`}>{o.label}</ConfirmButton>
        ) : (
          <button key={o.value} type="submit" name="status" value={o.value} className={`link-btn${o.danger ? " danger" : ""}`}>{o.label}</button>
        )
      )}
    </form>
  );
}
