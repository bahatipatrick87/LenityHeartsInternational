/* ------------------------------------------------------------------ */
/*  Official donation channels                                         */
/* ------------------------------------------------------------------ */

export type MobileMoneyAccount = { network: "MTN Mobile Money" | "Airtel Money"; number: string; accountName: string };
export type BankAccount = {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branch?: string;
  swiftCode?: string;
  currency?: string;
};
export type OnlineGiving = { label: string; url: string; note?: string };

export type DonationChannels = {
  mobileMoney: MobileMoneyAccount[];
  bank: BankAccount | null;
  /**
   * Donorbox campaign slug — the part after donorbox.org/ in the campaign URL
   * (e.g. "lenity-hearts" for https://donorbox.org/lenity-hearts). When set, the
   * secure Donorbox card/PayPal form is embedded in the "Card / online" tab.
   */
  donorboxCampaign: string | null;
  /** PayPal donate link, e.g. https://www.paypal.com/donate/?hosted_button_id=XXXX or https://paypal.me/handle */
  paypalUrl: string | null;
  /** Revolut.me username (the part after revolut.me/), e.g. "lenityhearts". */
  revolutHandle: string | null;
  /** Any other hosted card checkout (Flutterwave, Pesapal…), used for cards when no Donorbox campaign is set. */
  online: OnlineGiving | null;
};

/**
 * LHO's OFFICIAL payment details. Only enter accounts registered to the organisation and
 * confirmed by its Treasurer — every visitor's money goes exactly where these say.
 *
 * Each channel appears in the donation box automatically once filled in. While a channel
 * is empty, donors are offered a one-click email to request those details instead.
 *
 * Examples:
 *   mobileMoney: [{ network: "MTN Mobile Money", number: "+256 7XX XXX XXX", accountName: "Lenity Hearts Organisation" }]
 *   bank: { bankName: "…", accountName: "Lenity Hearts Organisation", accountNumber: "…", branch: "…", swiftCode: "…", currency: "UGX" }
 *   donorboxCampaign: "lenity-hearts"
 *   paypalUrl: "https://www.paypal.com/donate/?hosted_button_id=…"
 *   revolutHandle: "lenityhearts"
 *   online: { label: "Give by card or PayPal", url: "https://…", note: "Secure payment via Flutterwave" }
 */
export const donationChannels: DonationChannels = {
  mobileMoney: [],
  bank: null,
  donorboxCampaign: null,
  paypalUrl: null,
  revolutHandle: null,
  online: null,
};

/* ------------------------------------------------------------------ */
/*  Amounts (US dollars)                                               */
/* ------------------------------------------------------------------ */

/** The three suggested amounts; donors can also type any other amount. Each one has an example of its impact below. */
export const donationAmounts = [50, 100, 500];

/** What some amounts make possible — the examples LHO has published. */
export const amountImpact: Record<number, string> = {
  50: "provides sanitary products for 5 girls for 6 months",
  100: "plants 50 fruit trees in a school",
  500: "funds environmental training for 100 students",
};

export function formatUsd(amount: number) {
  // Whole dollars as "$50"; amounts with cents always show two digits ("$37.50", not "$37.5").
  const cents = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents, maximumFractionDigits: cents }).format(amount);
}
