// Web -> native bridge for the iOS store shell (React Native WebView).
//
// The shell (nexvar-math-academy-mobile, iap/bridge.ts) listens for JSON
// strings posted via window.ReactNativeWebView.postMessage. This module is
// the web half of that contract for the messages the pricing UI sends:
//
//   { type: "iap:open-paywall", userId, showOffer: true, reason }
//     Open the native RevenueCat paywall. Only sent when the access
//     block says iap.offer === "show" (trialing / expired) — Stripe-
//     active and comped accounts must never be offered IAP
//     (double-billing guard, App Review Guideline 3.1.1). `userId` is
//     the Academy user id; the shell logs RevenueCat in with it so the
//     purchase binds to this account.
//
//   { type: "iap:manage-subscription" }
//     Open the App Store subscription settings (Apple-managed accounts).
//
// Keep these shapes in sync with the mobile shell's bridge.ts.

export type IapPaywallReason = "trial" | "expired";

export type IapBridgeMessage =
  | {
      type: "iap:open-paywall";
      userId: string | null;
      showOffer: true;
      reason: IapPaywallReason;
    }
  | { type: "iap:manage-subscription" };

export function openPaywallMessage(
  userId: string | null,
  reason: IapPaywallReason
): IapBridgeMessage {
  return { type: "iap:open-paywall", userId, showOffer: true, reason };
}

export function manageSubscriptionMessage(): IapBridgeMessage {
  return { type: "iap:manage-subscription" };
}

/** The slice of `window` the bridge needs — injectable for tests. */
export interface IapBridgeWindow {
  ReactNativeWebView?: {
    postMessage: (message: string) => void;
  };
}

/**
 * Post a bridge message to the native shell. Returns false when the
 * WebView bridge is absent (plain browser, or a shell build without
 * it) so callers can show a retry line instead of a dead button.
 */
export function postIapBridgeMessage(
  message: IapBridgeMessage,
  target: IapBridgeWindow | undefined = typeof window !== "undefined"
    ? (window as IapBridgeWindow)
    : undefined
): boolean {
  const bridge = target?.ReactNativeWebView;
  if (!bridge || typeof bridge.postMessage !== "function") return false;
  bridge.postMessage(JSON.stringify(message));
  return true;
}
