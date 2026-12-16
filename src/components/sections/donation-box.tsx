"use client";

import { useEffect, useId, useState } from "react";
import Script from "next/script";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  CreditCard,
  Heart,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { mailto, site } from "@/content/site";
import { amountImpact, donationAmounts, donationChannels as channels, formatUsd } from "@/content/donations";
import { cn } from "@/lib/utils";

/*
 * Three-step donation checkout: amount (USD) → donor details → payment method.
 *
 * Card numbers are NEVER typed into this site. Card, PayPal and wallet payments are handed
 * to a PCI-compliant processor (Donorbox embed, PayPal or a hosted checkout link) configured
 * in src/content/donations.ts. Offline methods show the official account details.
 */

type Step = 1 | 2 | 3 | 4;
type Frequency = "once" | "monthly";
type Method = "card" | "paypal" | "revolut" | "mobile" | "bank";
type Donor = { firstName: string; lastName: string; email: string; phone: string; message: string; anonymous: boolean };

const steps = ["Amount", "Details", "Payment"] as const;

const methods: { id: Method; label: string; hint: string; available: boolean }[] = [
  { id: "card", label: "Credit / debit card", hint: "Visa, Mastercard & more", available: true },
  // PayPal and Revolut only appear once LHO adds an account; neither reliably receives payments for a Ugandan organisation.
  { id: "paypal", label: "PayPal", hint: "Pay with your PayPal account", available: Boolean(channels.paypalUrl) },
  { id: "revolut", label: "Revolut", hint: "Pay from your Revolut app", available: Boolean(channels.revolutHandle) },
  { id: "mobile", label: "Mobile Money", hint: "MTN or Airtel (Uganda)", available: true },
  { id: "bank", label: "Bank transfer", hint: "Local or international", available: true },
];

/** `showImpact` lists what each amount achieves; pages that already show that list next to the box leave it off. */
export function DonationBox({ className, showImpact = false }: { className?: string; showImpact?: boolean }) {
  const ids = useId();
  const [step, setStep] = useState<Step>(1);
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [amount, setAmount] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [donor, setDonor] = useState<Donor>({ firstName: "", lastName: "", email: "", phone: "", message: "", anonymous: false });
  const [method, setMethod] = useState<Method>("card");

  const monthly = frequency === "monthly";
  const summary = amount ? `${formatUsd(amount)}${monthly ? " / month" : ""}` : "";
  const impact = amount ? amountImpact[amount] : undefined;

  // Links such as /donate?amount=50 skip straight to the details step.
  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get("amount"));
    if (!Number.isFinite(requested) || requested < 1) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    setAmount(Math.round(requested * 100) / 100);
    setStep(2);
  }, []);

  function chooseAmount(value: number) {
    setAmount(value);
    setCustom("");
    setStep(2);
  }

  const customValue = Number(custom);
  const customValid = custom !== "" && Number.isFinite(customValue) && customValue >= 1;

  function confirmByEmail(how: string) {
    window.location.href = mailto(
      `Donation - ${summary} via ${how}`,
      `Hello ${site.name},\n\nI have made a donation:\n\nAmount: ${summary} (${monthly ? "monthly" : "one-time"})\nMethod: ${how}\nName: ${donor.firstName} ${donor.lastName}${donor.anonymous ? " (please keep anonymous)" : ""}\nEmail: ${donor.email}\nPhone: ${donor.phone || "N/A"}\n\nMessage:\n${donor.message || "N/A"}\n\nThank you!`,
    );
    setStep(4);
  }

  function requestDetails(how: string) {
    window.location.href = mailto(
      `Donation - request for ${how} details`,
      `Hello ${site.name},\n\nI would like to donate ${summary} (${monthly ? "monthly" : "one-time"}) by ${how}.\nPlease send me the official payment details or a secure payment link.\n\nName: ${donor.firstName} ${donor.lastName}\nEmail: ${donor.email}\n\nThank you!`,
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.75rem] border bg-card shadow-[0_30px_70px_-35px_hsl(214_60%_20%/0.55)]",
        className,
      )}
    >
      {/* Header + progress */}
      <div className="ink-glow px-6 pb-6 pt-7 text-ink-foreground sm:px-9">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
            <Heart className="size-5 fill-current" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-medium leading-tight">Make a donation</h2>
            <p className="flex items-center gap-1.5 text-sm text-white/70">
              <Lock className="size-3.5" aria-hidden="true" /> Secure · All amounts in US dollars (USD)
            </p>
          </div>
        </div>
        {step < 4 && (
          <ol className="mt-6 grid grid-cols-3 gap-2" aria-label="Donation steps">
            {steps.map((label, i) => {
              const n = (i + 1) as Step;
              const done = step > n;
              const current = step === n;
              return (
                <li key={label}>
                  <button
                    type="button"
                    disabled={!done}
                    onClick={() => setStep(n)}
                    aria-current={current ? "step" : undefined}
                    className="group w-full text-left disabled:cursor-default"
                  >
                    <span className={cn("block h-1.5 rounded-full transition-colors", done || current ? "bg-leaf" : "bg-white/20")} />
                    <span
                      className={cn(
                        "mt-2 flex items-center gap-1.5 text-xs font-semibold",
                        current ? "text-white" : done ? "text-white/80 group-hover:text-white" : "text-white/45",
                      )}
                    >
                      {done ? <Check className="size-3.5 text-leaf" aria-hidden="true" /> : <span>{n}.</span>}
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      <div className="px-6 py-8 sm:px-9">
        {/* ------------------------------------------------ Step 1: amount */}
        {step === 1 && (
          <div>
            <div role="radiogroup" aria-label="Frequency" className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="radio"
                  aria-checked={frequency === f}
                  onClick={() => setFrequency(f)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition",
                    frequency === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f === "once" ? (
                    "Give once"
                  ) : (
                    <>
                      <Heart className="size-4 fill-accent text-accent" aria-hidden="true" /> Monthly
                    </>
                  )}
                </button>
              ))}
            </div>

            <p className="mt-6 text-sm font-semibold text-foreground">Choose an amount</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {donationAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => chooseAmount(value)}
                  className="h-16 rounded-xl border border-input bg-background text-lg font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {formatUsd(value)}
                  {monthly && <span className="ml-0.5 text-xs font-medium opacity-70">/mo</span>}
                </button>
              ))}
            </div>

            <form
              className="mt-3 flex flex-col gap-2 min-[400px]:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (customValid) chooseAmount(Math.round(customValue * 100) / 100);
              }}
            >
              <label className="flex h-13 min-w-0 items-center min-[400px]:flex-1 gap-2 rounded-xl border border-input bg-background px-4 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
                <span className="text-lg font-semibold text-muted-foreground">$</span>
                <input
                  inputMode="decimal"
                  placeholder="Other amount"
                  aria-label="Other amount in US dollars"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value.replace(/[^\d.]/g, ""))}
                  className="w-full min-w-0 bg-transparent text-lg font-semibold outline-none placeholder:text-base placeholder:font-normal placeholder:text-muted-foreground"
                />
                <span className="text-xs font-semibold text-muted-foreground">USD</span>
              </label>
              <Button type="submit" variant="accent" size="lg" className="rounded-xl px-5" disabled={!customValid}>
                Continue <ArrowRight />
              </Button>
            </form>

            {showImpact && (
              <ul className="mt-7 space-y-2 border-t pt-6 text-sm text-muted-foreground">
                {Object.entries(amountImpact).map(([value, text]) => (
                  <li key={value}>
                    <strong className="text-foreground">{formatUsd(Number(value))}</strong> {text}.
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* ------------------------------------------------ Step 2: details */}
        {step === 2 && amount && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(3);
            }}
          >
            <Summary summary={summary} impact={impact} onChange={() => setStep(1)} />

            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" htmlFor={`${ids}-first`}>
                  <Input
                    id={`${ids}-first`}
                    autoComplete="given-name"
                    required
                    maxLength={60}
                    value={donor.firstName}
                    onChange={(e) => setDonor({ ...donor, firstName: e.target.value })}
                  />
                </Field>
                <Field label="Last name" htmlFor={`${ids}-last`}>
                  <Input
                    id={`${ids}-last`}
                    autoComplete="family-name"
                    required
                    maxLength={60}
                    value={donor.lastName}
                    onChange={(e) => setDonor({ ...donor, lastName: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Email" htmlFor={`${ids}-email`}>
                <Input
                  id={`${ids}-email`}
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={255}
                  value={donor.email}
                  onChange={(e) => setDonor({ ...donor, email: e.target.value })}
                />
              </Field>
              <Field label="Phone" htmlFor={`${ids}-phone`} optional>
                <Input
                  id={`${ids}-phone`}
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  value={donor.phone}
                  onChange={(e) => setDonor({ ...donor, phone: e.target.value })}
                />
              </Field>
              <Field label="Message or dedication" htmlFor={`${ids}-msg`} optional>
                <Textarea
                  id={`${ids}-msg`}
                  rows={2}
                  maxLength={1000}
                  value={donor.message}
                  onChange={(e) => setDonor({ ...donor, message: e.target.value })}
                />
              </Field>
              <label className="flex items-center gap-3 text-sm text-foreground/85">
                <input
                  type="checkbox"
                  checked={donor.anonymous}
                  onChange={(e) => setDonor({ ...donor, anonymous: e.target.checked })}
                  className="size-4 accent-accent"
                />
                Keep my donation anonymous
              </label>
            </div>

            <div className="mt-8 flex gap-3">
              <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)}>
                <ArrowLeft /> Back
              </Button>
              <Button type="submit" variant="accent" size="lg" className="flex-1">
                Continue to payment <ArrowRight />
              </Button>
            </div>
          </form>
        )}

        {/* ------------------------------------------------ Step 3: payment */}
        {step === 3 && amount && (
          <div>
            <Summary summary={summary} impact={impact} onChange={() => setStep(1)} />

            <p className="mt-6 text-sm font-semibold text-foreground">Choose a payment method</p>
            <div role="radiogroup" aria-label="Payment method" className="mt-3 grid gap-2 sm:grid-cols-2">
              {methods
                .filter((m) => m.available)
                .map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={method === m.id}
                    onClick={() => setMethod(m.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all",
                      method === m.id ? "border-accent bg-accent-soft ring-2 ring-accent/25" : "border-input hover:border-accent/50",
                    )}
                  >
                    <MethodIcon method={m.id} />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground">{m.label}</span>
                      <span className="block text-xs text-muted-foreground">{m.hint}</span>
                    </span>
                  </button>
                ))}
            </div>

            <div className="mt-6">
              {method === "card" &&
                (channels.donorboxCampaign ? (
                  <DonorboxForm campaign={channels.donorboxCampaign} amount={amount} monthly={monthly} donor={donor} />
                ) : channels.online ? (
                  <HostedCheckout
                    label={`Pay ${summary} securely`}
                    url={channels.online.url}
                    note={`${channels.online.note ?? channels.online.label}. Enter ${summary} and your card details on the secure payment page.`}
                    onDone={() => confirmByEmail("card")}
                  />
                ) : (
                  <ComingSoon method="card" onRequest={() => requestDetails("card")} />
                ))}

              {method === "paypal" &&
                (channels.paypalUrl ? (
                  <HostedCheckout
                    label={`Continue to PayPal`}
                    url={channels.paypalUrl}
                    note={`You will complete your donation of ${summary} on PayPal's secure site.`}
                    onDone={() => confirmByEmail("PayPal")}
                  />
                ) : channels.donorboxCampaign ? (
                  <DonorboxForm campaign={channels.donorboxCampaign} amount={amount} monthly={monthly} donor={donor} />
                ) : (
                  <ComingSoon method="PayPal" onRequest={() => requestDetails("PayPal")} />
                ))}

              {method === "revolut" && channels.revolutHandle && (
                <HostedCheckout
                  label="Pay with Revolut"
                  url={`https://revolut.me/${encodeURIComponent(channels.revolutHandle)}`}
                  note={`Enter ${summary} on the Revolut page and add the note "DONATION".`}
                  onDone={() => confirmByEmail("Revolut")}
                />
              )}

              {method === "mobile" &&
                (channels.mobileMoney.length > 0 ? (
                  <div className="space-y-3">
                    {channels.mobileMoney.map((acc) => (
                      <DetailsCard key={acc.number} title={acc.network}>
                        <DetailRow label="Number" value={acc.number} copy />
                        <DetailRow label="Account name" value={acc.accountName} />
                      </DetailsCard>
                    ))}
                    <Instruction>
                      Send the Ugandan-shilling equivalent of <strong>{summary}</strong> with the reason <Code>DONATION</Code>.
                      Confirm the name shown is <strong>{site.name}</strong> before approving.
                    </Instruction>
                    <DoneButton onClick={() => confirmByEmail("Mobile Money")} />
                  </div>
                ) : (
                  <ComingSoon method="Mobile Money" onRequest={() => requestDetails("Mobile Money")} offline />
                ))}

              {method === "bank" &&
                (channels.bank ? (
                  <div className="space-y-3">
                    <DetailsCard title={channels.bank.bankName}>
                      <DetailRow label="Account name" value={channels.bank.accountName} />
                      <DetailRow label="Account number" value={channels.bank.accountNumber} copy />
                      {channels.bank.branch && <DetailRow label="Branch" value={channels.bank.branch} />}
                      {channels.bank.swiftCode && <DetailRow label="SWIFT / BIC" value={channels.bank.swiftCode} copy />}
                      {channels.bank.currency && <DetailRow label="Currency" value={channels.bank.currency} />}
                    </DetailsCard>
                    <Instruction>
                      Transfer <strong>{summary}</strong> using the reference <Code>DONATION</Code>.
                    </Instruction>
                    <DoneButton onClick={() => confirmByEmail("bank transfer")} />
                  </div>
                ) : (
                  <ComingSoon method="bank transfer" onRequest={() => requestDetails("bank transfer")} offline />
                ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button type="button" variant="ghost" onClick={() => setStep(2)}>
                <ArrowLeft /> Back
              </Button>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-secondary" aria-hidden="true" /> Card details are never stored on this site
              </p>
            </div>
          </div>
        )}

        {/* ------------------------------------------------ Thank you */}
        {step === 4 && (
          <div className="py-6 text-center" role="status">
            <span className="mx-auto grid size-16 animate-scale-in place-items-center rounded-full bg-secondary text-secondary-foreground">
              <Check className="size-8" />
            </span>
            <h3 className="mt-5 font-display text-2xl text-foreground">Thank you{donor.firstName ? `, ${donor.firstName}` : ""}!</h3>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
              Your email app should now be open with your donation details. Press <strong>send</strong> so we can confirm
              your {summary} donation.
            </p>
            <p className="mt-4 font-display text-lg italic text-secondary">{site.motto}</p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setAmount(null);
                setStep(1);
              }}
            >
              Make another donation
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */

function Summary({ summary, impact, onChange }: { summary: string; impact?: string; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-muted p-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your donation</p>
        <p className="font-display text-2xl font-medium text-foreground">{summary}</p>
        {impact && <p className="mt-0.5 text-xs text-muted-foreground">This {impact}.</p>}
      </div>
      <Button type="button" variant="outline" size="sm" onClick={onChange}>
        Change
      </Button>
    </div>
  );
}

function MethodIcon({ method }: { method: Method }) {
  const base = "grid size-10 shrink-0 place-items-center rounded-lg text-base font-bold";
  switch (method) {
    case "card":
      return (
        <span className={cn(base, "bg-primary-soft text-primary")}>
          <CreditCard className="size-5" aria-hidden="true" />
        </span>
      );
    case "paypal":
      return (
        <span className={cn(base, "bg-[#ffc439]/30 italic text-[#003087] dark:text-[#ffc439]")} aria-hidden="true">
          P
        </span>
      );
    case "revolut":
      return (
        <span className={cn(base, "bg-foreground text-background")} aria-hidden="true">
          R
        </span>
      );
    case "mobile":
      return (
        <span className={cn(base, "bg-[#ffcc00]/30 text-[hsl(40_90%_28%)] dark:text-[#ffcc00]")}>
          <Smartphone className="size-5" aria-hidden="true" />
        </span>
      );
    case "bank":
      return (
        <span className={cn(base, "bg-secondary-soft text-secondary")}>
          <Building2 className="size-5" aria-hidden="true" />
        </span>
      );
  }
}

/** Donorbox's secure form (card, PayPal, wallets), prefilled with amount, frequency and donor. */
function DonorboxForm({ campaign, amount, monthly, donor }: { campaign: string; amount: number; monthly: boolean; donor: Donor }) {
  const params = new URLSearchParams({
    amount: String(amount),
    default_interval: monthly ? "m" : "o",
    first_name: donor.firstName,
    last_name: donor.lastName,
    email: donor.email,
  });
  return (
    <div>
      <Script src="https://donorbox.org/widget.js" strategy="lazyOnload" />
      <iframe
        src={`https://donorbox.org/embed/${encodeURIComponent(campaign)}?${params.toString()}`}
        name="donorbox"
        title="Secure donation payment by Donorbox"
        allow="payment"
        className="h-[860px] w-full rounded-xl border bg-white"
      />
    </div>
  );
}

function HostedCheckout({ label, url, note, onDone }: { label: string; url: string; note: string; onDone: () => void }) {
  return (
    <div className="space-y-3 rounded-xl border bg-background p-5">
      <p className="text-sm text-muted-foreground">{note}</p>
      <Button asChild variant="accent" size="lg" className="w-full">
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Lock /> {label} <ArrowUpRight />
        </a>
      </Button>
      <DoneButton onClick={onDone} />
    </div>
  );
}

function DoneButton({ onClick }: { onClick: () => void }) {
  return (
    <Button type="button" variant="outline" className="w-full" onClick={onClick}>
      <Check /> I&apos;ve completed my donation
    </Button>
  );
}

function ComingSoon({ method, onRequest, offline }: { method: string; onRequest: () => void; offline?: boolean }) {
  return (
    <div className="rounded-xl border border-dashed bg-background p-5">
      <p className="text-sm leading-relaxed text-foreground/85">
        {offline
          ? `We share our official ${method} details directly with each donor, so you can be sure your donation reaches us.`
          : `Secure online ${method} payment is being set up. Request a payment link and we will send it to you directly.`}
      </p>
      <Button variant="outline" className="mt-4 w-full" onClick={onRequest}>
        <Mail /> Request {offline ? `${method} details` : "a secure payment link"}
      </Button>
    </div>
  );
}

function DetailsCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-background">
      <p className="border-b px-5 py-3 text-sm font-semibold text-foreground">{title}</p>
      <dl className="divide-y">{children}</dl>
    </div>
  );
}

function DetailRow({ label, value, copy }: { label: string; value: string; copy?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex items-center gap-2 text-right font-semibold text-foreground">
        <span className="break-all">{value}</span>
        {copy && (
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(value);
                toast.success(`${label} copied`);
              } catch {
                toast.error("Couldn't copy. Please copy it manually.");
              }
            }}
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label={`Copy ${label}`}
          >
            <Copy className="size-4" />
          </button>
        )}
      </dd>
    </div>
  );
}

function Instruction({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl bg-accent-soft p-4 text-sm leading-relaxed text-foreground/85">{children}</p>;
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs font-semibold">{children}</code>;
}
