/* Small browser events so separate sections can talk to each other
   without turning the whole page into one client component. */
import type { RegionId } from "@/data/regions";

const SHOW_DESTINATION = "ap:show-destination";

/** Open a region tab and scroll to the Destinations section. */
export function showDestination(id: RegionId) {
  window.dispatchEvent(new CustomEvent<RegionId>(SHOW_DESTINATION, { detail: id }));
  document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
}

export function onShowDestination(cb: (id: RegionId) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<RegionId>).detail);
  window.addEventListener(SHOW_DESTINATION, handler);
  return () => window.removeEventListener(SHOW_DESTINATION, handler);
}
