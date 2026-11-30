import { CreditCard } from "lucide-react";

/** NY State's Medicaid transportation manager for NYC (Medical Answering Services). */
const MEDICAID_TRANSPORT_URL = "https://www.medanswering.com/";

/**
 * Says up front that rides are private pay. Most searches for "wheelchair transportation NYC" come from
 * Medicaid riders; telling them early (and where to go instead) saves them a wasted booking form.
 */
export function PrivatePayNote({ variant = "card" }: { variant?: "strip" | "card" }) {
  if (variant === "strip") {
    return (
      <div className="bg-primary text-white">
        <p className="container-page py-1.5 text-center text-xs sm:text-sm">
          <strong>Private pay</strong> · Card, Apple Pay &amp; Google Pay ·{" "}
          <span className="whitespace-nowrap">No Medicaid or insurance billing</span>
        </p>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-secondary/30 bg-surface p-4 text-sm text-ink">
      <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden />
      <p>
        <strong>Private-pay service.</strong> You pay us directly by card, Apple Pay or Google Pay, and every ride
        comes with a detailed receipt for your FSA/HSA or private insurance. We don&apos;t bill Medicaid or insurance.
        Have Medicaid? Book your ride through{" "}
        <a href={MEDICAID_TRANSPORT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">
          Medicaid transportation (MAS)
        </a>
        .
      </p>
    </div>
  );
}
