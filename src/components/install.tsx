"use client";

import { useSyncExternalStore } from "react";

/** What Chrome, Edge and Samsung Internet send when the site can be installed. */
interface InstallOffer extends Event {
  prompt(): Promise<unknown>;
}

let offer: InstallOffer | null = null;
let tell = () => {};

// From the moment this file runs, not from an effect: the offer may come before React is ready.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    offer = event as InstallOffer;
    tell();
  });
  window.addEventListener("appinstalled", () => {
    offer = null;
    tell();
  });
}

function subscribe(listener: () => void) {
  tell = listener;
  return () => {
    tell = () => {};
  };
}

/** iPhones and iPads send no offer: there it is done by hand from the share menu. */
function wayToInstall(): "offer" | "share" | null {
  if (offer) return "offer";
  const apple =
    /iPhone|iPad/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return apple && !matchMedia("(display-mode: standalone)").matches ? "share" : null;
}

const LINK = "cursor-pointer py-2 underline underline-offset-4 hover:text-accent";

/** Shown only where it works, and not inside the installed app. */
export function Install() {
  const way = useSyncExternalStore(subscribe, wayToInstall, () => null);
  if (way === "offer") {
    return (
      <button type="button" onClick={() => offer?.prompt()} className={LINK}>
        앱 설치
      </button>
    );
  }
  if (way === "share") {
    return (
      <details className="text-right">
        <summary className={`${LINK} list-none [&::-webkit-details-marker]:hidden`}>앱 설치</summary>
        <p className="mt-1">
          <span className="inline-block">공유 버튼을 누르고</span>{" "}
          <span className="inline-block">‘홈 화면에 추가’를 고르세요.</span>
        </p>
      </details>
    );
  }
  return null;
}
