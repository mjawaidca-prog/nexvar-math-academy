"use client";
import { useEffect, useState } from "react";
import MapleLeafMark from "./MapleLeafMark";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

const DISMISS_KEY = "nma_pwa_dismissed";

/**
 * Stage 1 PWA client setup:
 * - registers /sw.js (production only)
 * - shows a dismissible "install the app" banner when the browser offers
 *   installation (Android/Chrome), or the Share → Add to Home Screen hint
 *   on iOS Safari; never shows inside an already-installed (standalone) app.
 */
export default function PwaSetup() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(true); // until localStorage is read

  useEffect(() => {
    // Inside the native store shell there is nothing to install — the user
    // already has the app. Never register the SW or show install prompts.
    if (window.navigator.userAgent.includes("NexvarMathApp")) {
      setDismissed(true);
      return;
    }

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* offline support is a progressive enhancement; ignore failures */
      });
    }

    let dismissedFlag = false;
    try {
      dismissedFlag = window.localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      dismissedFlag = false;
    }
    setDismissed(dismissedFlag);
    if (dismissedFlag) return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const ua = window.navigator.userAgent;
    const isIos = /iphone|ipad|ipod/i.test(ua);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|chrome/i.test(ua);
    if (isIos && isSafari) setShowIosHint(true);

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* private mode — banner simply returns next visit */
    }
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
