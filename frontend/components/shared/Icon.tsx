export type IconName =
  | "pin" | "clock" | "money" | "heart" | "arrow" | "left" | "right" | "down"
  | "visa" | "cap" | "lang" | "bank" | "clip" | "brief" | "doc" | "cal"
  | "book" | "chart" | "id" | "shield" | "filter" | "users" | "search" | "plane"
  | "home" | "user" | "mail" | "lock" | "plus" | "check" | "inbox" | "eye" | "eye-off" | "x"
  | "hardhat" | "gear" | "laptop" | "truck" | "chef" | "medical" | "bolt" | "wrench" | "flame";

export default function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`ic ${className}`.trim()} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
