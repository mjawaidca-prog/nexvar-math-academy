"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import MapleLeafMark from "./MapleLeafMark";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

const DISMISS_KEY = "nma_pwa_dismissed";
const DISMISS_EVENT = "nma-pwa-dismissed";

/**
 * Stage 1 PWA client setup:
 * - registers /sw.js (production only)
 * - shows a dismissible "install the app" banner when the browser offers
 *   installation (Android/Chrome), or the Share → Add to Home Screen hint
 *   on iOS Safari; never shows inside an already-installed (standalone) app.
 *
 * Browser facts (user agent, standalone mode) and the stored dismissal
 * flag are external, session/browser-held values, so they are read
 * through useSyncExternalStore — server snapshots keep the banner
 * hidden until the client values resolve, exactly as the previous
 * effect-set state did.
 */
function subscribeNoop(): () => void {
  return () => {};
}

/** "<user agent>\n<standalone 0|1>" — one stable string per session. */
function getBrowserSnapshot(): string {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return `${window.navigator.userAgent}\n${standalone ? "1" : "0"}`;
}

function getServerBrowserSnapshot(): string {
  return "\n0";
}

function subscribeDismissed(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(DISMISS_EVENT, onChange);
  };
}

function getDismissedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerDismissedSnapshot(): boolean {
  return true; // hidden until localStorage is read
}

export default function PwaSetup() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  // A dismissal in this visit hides the banner even when the storage
  // write itself failed (private mode) — as the old state flag did.
  const [dismissedHere, setDismissedHere] = useState(false);

  const browser = useSyncExternalStore(
    subscribeNoop,
    getBrowserSnapshot,
    getServerBrowserSnapshot
  );
  const [ua, standaloneFlag] = browser.split("\n");
  const inShell = ua.includes("NexvarMathApp");
  const standalone = standaloneFlag === "1";
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isSafari = /safari/i.test(ua) && !/crios|fxios|chrome/i.test(ua);
  const showIosHint = isIos && isSafari && !standalone && !inShell;

  const storedDismissed = useSyncExternalStore(
    subscribeDismissed,
    getDismissedSnapshot,
    getServerDismissedSnapshot
  );
  const dismissed = dismissedHere || storedDismissed;

  useEffect(() => {
    // Inside the native store shell there is nothing to install — the user
    // already has the app. Never register the SW or show install prompts.
    if (inShell) return;

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* offline support is a progressive enhancement; ignore failures */
      });
    }

    if (dismissed || standalone) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, [inShell, dismissed, standalone]);

  const dismiss = () => {
    setDismissedHere(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* private mode — banner simply returns next visit */
    }
    window.dispatchEvent(new Event(DISMISS_EVENT));
  };

  const install = async () => {
    if (!deferred) return;
    try {
      await deferred.prompt();
      await deferred.userChoice;
    } catch {
      /* user closed the native prompt */
    }
    setDeferred(null);
    dismiss();
  };

  if (dismissed || (!deferred && !showIosHint)) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm">
      <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-xl">
        <div className="mt-0.5 shrink-0">
          <MapleLeafMark size={30} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] font-bold text-ink">
            Install Math Academy
          </p>
          {deferred ? (
            <p className="mt-0.5 text-[13px] leading-snug text-ink2">
              Add it to your home screen for a full-screen, app-like experience.
            </p>
          ) : (
            <p className="mt-0.5 text-[13px] leading-snug text-ink2">
              Tap the Share button, then “Add to Home Screen”, for a full-screen,
              app-like experience.
            </p>
          )}
          <div className="mt-2.5 flex items-center gap-2">
            {deferred ? (
              <button
                type="button"
                onClick={install}
                className="rounded-full bg-maple px-4 py-1.5 text-[13px] font-bold text-white"
              >
                Install app
              </button>
            ) : null}
            <button
              type="button"
              onClick={dismiss}
              className="rounded-full px-3 py-1.5 text-[13px] font-semibold text-ink2"
            >
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
