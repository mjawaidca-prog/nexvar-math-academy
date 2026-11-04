/**
 * Clerk is env-gated (Milestone 2 scaffold): the app only mounts
 * ClerkProvider / clerkMiddleware when a publishable key is configured.
 * Without keys everything stays public and students learn as guests,
 * with progress saved to the anonymous device cookie instead.
 */
export const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
