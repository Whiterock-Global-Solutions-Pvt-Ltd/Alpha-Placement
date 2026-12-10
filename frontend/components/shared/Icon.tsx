export type IconName =
  | "pin" | "clock" | "money" | "heart" | "arrow" | "left" | "right" | "down"
  | "visa" | "cap" | "lang" | "bank" | "clip" | "brief" | "doc" | "cal"
  | "book" | "chart" | "id" | "shield" | "filter" | "users" | "search" | "plane"
  | "home" | "user" | "mail" | "lock" | "plus" | "check" | "inbox";

export default function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`ic ${className}`.trim()} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
