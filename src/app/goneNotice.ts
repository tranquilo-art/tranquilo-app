import { type MessageKey, t } from "../i18n/index";
import { on } from "../utils/on";

const GONE_PARAM = "gone";

const GONE_MESSAGES: Record<string, MessageKey> = {
  storyline: "gone.storyline",
  shelf: "gone.shelf",
  artwork: "gone.artwork",
};

// Removes ?gone= even when its value is unknown, so a reload stays quiet.
// Read before anything rewrites the address.
export function takeGoneKind(): string | null {
  const url = new URL(location.href);
  const kind = url.searchParams.get(GONE_PARAM);
  if (kind === null) return null;
  url.searchParams.delete(GONE_PARAM);
  history.replaceState(
    history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
  return Object.hasOwn(GONE_MESSAGES, kind) ? kind : null;
}

// Never alongside the share banner: the two would compete for one arrival.
export function showGoneNotice(
  el: HTMLElement,
  kind: string | null,
  shareBannerShown: boolean,
): boolean {
  if (!kind || shareBannerShown) return false;
  const text = el.querySelector(".gone-notice-text") as HTMLElement;
  const close = el.querySelector(".gone-notice-close") as HTMLButtonElement;
  text.textContent = t(GONE_MESSAGES[kind]);
  close.setAttribute("aria-label", t("gone.dismiss"));
  on(close, () => {
    el.hidden = true;
  });
  el.dataset.kind = kind;
  el.hidden = false;
  return true;
}
