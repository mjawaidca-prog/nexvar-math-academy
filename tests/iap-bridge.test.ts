import { describe, expect, it } from "vitest";
import {
  manageSubscriptionMessage,
  openPaywallMessage,
  postIapBridgeMessage,
} from "@/lib/iapBridge";

// The message shapes are the contract with the iOS shell
// (nexvar-math-academy-mobile iap/bridge.ts parseBridgeMessage):
// JSON strings posted via window.ReactNativeWebView.postMessage.
describe("iap bridge messages", () => {
  it("open-paywall carries the Academy user id, showOffer and reason", () => {
    expect(openPaywallMessage("user-1", "trial")).toEqual({
      type: "iap:open-paywall",
      userId: "user-1",
      showOffer: true,
      reason: "trial",
    });
    expect(openPaywallMessage("user-1", "expired")).toEqual({
      type: "iap:open-paywall",
      userId: "user-1",
      showOffer: true,
      reason: "expired",
    });
    // A missing user id stays null — the shell then shows its
    // sign-in-first paywall state instead of selling unbound.
    expect(openPaywallMessage(null, "expired")).toEqual({
      type: "iap:open-paywall",
      userId: null,
      showOffer: true,
      reason: "expired",
    });
  });

  it("manage-subscription is the bare message the shell expects", () => {
    expect(manageSubscriptionMessage()).toEqual({
      type: "iap:manage-subscription",
    });
  });

  it("postIapBridgeMessage posts JSON through ReactNativeWebView", () => {
    const posted: string[] = [];
    const sent = postIapBridgeMessage(openPaywallMessage("user-1", "trial"), {
      ReactNativeWebView: { postMessage: (m) => posted.push(m) },
    });
    expect(sent).toBe(true);
    expect(posted).toHaveLength(1);
    expect(JSON.parse(posted[0])).toEqual({
      type: "iap:open-paywall",
      userId: "user-1",
      showOffer: true,
      reason: "trial",
    });
  });

  it("postIapBridgeMessage reports false when the bridge is absent", () => {
    expect(postIapBridgeMessage(manageSubscriptionMessage(), {})).toBe(false);
    expect(postIapBridgeMessage(manageSubscriptionMessage(), undefined)).toBe(
      false
    );
  });
});
