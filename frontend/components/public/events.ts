/* Small browser events so separate sections can talk to each other
   without turning the whole page into one client component. */

export const DESTINATIONS = ["germany", "ireland", "netherlands"] as const;
export type Destination = (typeof DESTINATIONS)[number];

const SHOW_DESTINATION = "ap:show-destination";

/** Open a destination tab and scroll to the Destinations section. */
export function showDestination(id: Destination) {
  window.dispatchEvent(new CustomEvent<Destination>(SHOW_DESTINATION, { detail: id }));
  document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
}

export function onShowDestination(cb: (id: Destination) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<Destination>).detail);
  window.addEventListener(SHOW_DESTINATION, handler);
  return () => window.removeEventListener(SHOW_DESTINATION, handler);
}
