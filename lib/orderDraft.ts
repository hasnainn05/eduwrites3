// The order form's draft and the checkout in progress, kept in the tab's
// sessionStorage (shared by the order form and the profile page).

export const DRAFT_KEY = "eduwrites-order-draft";
/**
 * The checkout in progress: its id (so the same order is reused, never
 * duplicated) and a fingerprint of the details it was made with. Kept while
 * the student is on Stripe's page, so Back returns to the last step with the
 * same order; cleared once the order is paid, placed or abandoned.
 */
export const CHECKOUT_KEY = "eduwrites-order-checkout";
export type SavedCheckout = { ref: string; fp: string };
export const readCheckout = (): SavedCheckout | null => {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_KEY);
    return raw ? (JSON.parse(raw) as SavedCheckout) : null;
  } catch {
    return null;
  }
};
/** Forget the draft and the checkout in progress (also used by the profile page). */
export function clearOrderDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
    sessionStorage.removeItem(CHECKOUT_KEY);
  } catch {
    /* storage unavailable */
  }
}
