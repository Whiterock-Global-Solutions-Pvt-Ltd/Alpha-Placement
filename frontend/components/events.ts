/* Small browser events so separate sections can talk to each other
   without turning the whole page into one client component. */

export const DESTINATIONS = ["germany", "ireland", "netherlands"] as const;
export type Destination = (typeof DESTINATIONS)[number];

const SHOW_DESTINATION = "ap:show-destination";
const ENQUIRE = "ap:enquire";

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

/** Prefill the contact form with a job and scroll to it. */
export function enquire(jobLabel: string) {
  window.dispatchEvent(new CustomEvent<string>(ENQUIRE, { detail: jobLabel }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export function onEnquire(cb: (jobLabel: string) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<string>).detail);
  window.addEventListener(ENQUIRE, handler);
  return () => window.removeEventListener(ENQUIRE, handler);
}
