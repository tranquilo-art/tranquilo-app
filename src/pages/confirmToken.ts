// Read and dropped before the analytics beacon can see the address.
export const confirmToken: string | null = new URLSearchParams(
  location.hash.slice(1),
).get("t");

if (confirmToken !== null) {
  history.replaceState(null, "", `${location.pathname}${location.search}`);
}
