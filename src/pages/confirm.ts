// pages/confirm.html: the button an emailed signup link leads to.
import { confirmToken } from "./confirmToken";
import "../analytics/cloudflareBeacon";
import { callApi } from "../lib/callApi.ts";
import { on } from "../utils/on";

const byId = (id: string) => document.getElementById(id) as HTMLElement;
const ask = byId("confirmAsk");
const button = byId("confirmBtn") as HTMLButtonElement;
const failed = byId("confirmFailed");

function finish(id: "confirmDone" | "confirmExpired"): void {
  ask.style.display = "none";
  byId(id).style.display = "block";
}

async function confirm(token: string): Promise<void> {
  failed.classList.remove("show");
  button.disabled = true;
  try {
    const res = await callApi("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    if (res.ok) return finish("confirmDone");
    if (res.status === 400) return finish("confirmExpired");
  } catch (_e) {
    // Falls through to the retry message.
  }
  failed.classList.add("show");
  button.disabled = false;
}

const token = confirmToken;
if (token) on(button, () => confirm(token));
else finish("confirmExpired");
