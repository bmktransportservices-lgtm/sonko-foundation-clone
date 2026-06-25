"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Loader2, Phone, XCircle } from "lucide-react"
import {
  contributionTiers,
  getProgramme,
  type Tier,
} from "@/lib/programmes"

type Step = "amount" | "pay" | "processing" | "success" | "failed"

const tickerItems = [
  "0741****09 received Ksh 5,000",
  "0728****14 received Ksh 10,000",
  "0712****88 received Ksh 14,000",
  "0790****32 received Ksh 30,000",
  "0733****51 received Ksh 15,000",
]

export function ApplyFlow({ slug }: { slug: string }) {
  const programme = getProgramme(slug) ?? getProgramme("maternal-care")!
  const [step, setStep] = useState<Step>("amount")
  const [tier, setTier] = useState<Tier | null>(null)
  const [phone, setPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [tickerIndex, setTickerIndex] = useState(0)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const id = setInterval(
      () => setTickerIndex((i) => (i + 1) % tickerItems.length),
      3500,
    )
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [])

  function pollStatus(reference: string) {
    let attempts = 0
    pollRef.current = setInterval(async () => {
      attempts += 1
      try {
        const res = await fetch(
          `/api/payhero/status?reference=${encodeURIComponent(reference)}`,
        )
        const data = await res.json()
        if (data.status === "SUCCESS") {
          if (pollRef.current) clearInterval(pollRef.current)
          setStep("success")
        } else if (data.status === "FAILED") {
          if (pollRef.current) clearInterval(pollRef.current)
          setError("The payment was cancelled or failed. Please try again.")
          setStep("failed")
        }
      } catch {
        // keep polling
      }
      if (attempts >= 24) {
        if (pollRef.current) clearInterval(pollRef.current)
        setError(
          "We didn't receive a confirmation in time. If you completed the payment, our team will verify it shortly.",
        )
        setStep("failed")
      }
    }, 5000)
  }

  async function handlePay() {
    if (!tier) return
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch("/api/payhero/stk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: tier.fee,
          phone,
          programme: programme.title,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Could not start the payment.")
        setSubmitting(false)
        return
      }
      setStep("processing")
      setSubmitting(false)
      pollStatus(data.reference)
    } catch {
      setError("Network error. Please check your connection and try again.")
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Step: select contribution */}
      {step === "amount" && (
        <>
          <Link
            href="/#apply"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all programmes
          </Link>

          <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-9">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
              Select your contribution
            </h1>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              For {programme.title}. You will receive the full assistance amount
              after paying the one-time donation (fee).
            </p>

            <div
              className="mt-6 overflow-hidden rounded-full bg-primary/10 px-5 py-3"
              aria-live="polite"
            >
              <p className="text-center text-sm font-medium text-primary">
                {tickerItems[tickerIndex]} &middot; just now
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {contributionTiers.map((t) => {
                const active = tier?.assistance === t.assistance
                return (
                  <button
                    key={t.assistance}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`flex flex-col items-center rounded-2xl border-2 px-4 py-6 text-center transition-colors ${
                      active
                        ? "border-primary bg-primary/5"
                        : "border-border bg-secondary/40 hover:border-primary/40"
                    }`}
                  >
                    <span className="font-heading text-2xl font-semibold text-foreground">
                      Ksh {t.assistance.toLocaleString()}
                    </span>
                    <span className="mt-2 text-sm font-semibold text-accent-foreground">
                      Fee: Ksh {t.fee.toLocaleString()}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              disabled={!tier}
              onClick={() => setStep("pay")}
              className="mt-8 w-full rounded-full bg-primary py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
            >
              Continue &rarr;
            </button>
          </div>
        </>
      )}

      {/* Step: pay */}
      {step === "pay" && tier && (
        <>
          <button
            type="button"
            onClick={() => setStep("amount")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to packages
          </button>

          <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-9">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-accent-foreground">
              Complete your donation
            </h1>

            <div className="mt-5 rounded-2xl bg-secondary/50 p-5 text-sm leading-relaxed">
              <p className="text-foreground">
                <span className="font-semibold">Programme:</span>{" "}
                {programme.title}
              </p>
              <p className="mt-1 text-foreground">
                <span className="font-semibold">You will receive assistance:</span>{" "}
                <span className="font-semibold text-primary">
                  KES {tier.assistance.toLocaleString()}
                </span>
              </p>
              <p className="mt-1 text-foreground">
                <span className="font-semibold">You pay (donation):</span>{" "}
                <span className="font-semibold text-accent-foreground">
                  KES {tier.fee.toLocaleString()}
                </span>
              </p>
            </div>

            <label
              htmlFor="mpesa"
              className="mt-6 flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <Phone className="h-4 w-4 text-primary" /> M-Pesa Number
            </label>
            <input
              id="mpesa"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="07XXXXXXXX or 01XXXXXXXX"
              className="mt-2 w-full rounded-full border border-border bg-card px-5 py-3.5 text-base text-foreground outline-none focus:border-primary"
            />

            {error && (
              <p className="mt-3 text-sm font-medium text-destructive">{error}</p>
            )}

            <button
              type="button"
              disabled={submitting || phone.trim().length < 9}
              onClick={handlePay}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
              {submitting ? "Sending prompt..." : "Pay Donation via M-Pesa"}
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              You&apos;ll receive an M-Pesa prompt on your phone. Enter your PIN
              to complete the donation.
            </p>
          </div>
        </>
      )}

      {/* Step: processing */}
      {step === "processing" && tier && (
        <div className="mt-6 rounded-3xl border border-border bg-card p-9 text-center shadow-sm">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <h1 className="mt-5 font-heading text-2xl font-semibold text-foreground">
            Check your phone
          </h1>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            We&apos;ve sent an M-Pesa prompt for{" "}
            <span className="font-semibold text-foreground">
              KES {tier.fee.toLocaleString()}
            </span>
            . Enter your PIN to confirm. This may take a few moments.
          </p>
        </div>
      )}

      {/* Step: success */}
      {step === "success" && tier && (
        <div className="mt-6 rounded-3xl border border-border bg-card p-9 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
          <h1 className="mt-5 font-heading text-2xl font-semibold text-foreground">
            Donation received. Asante sana!
          </h1>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Your {programme.title} application is confirmed. Our team will
            contact you about your KES {tier.assistance.toLocaleString()}{" "}
            assistance.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Back to home
          </Link>
        </div>
      )}

      {/* Step: failed */}
      {step === "failed" && (
        <div className="mt-6 rounded-3xl border border-border bg-card p-9 text-center shadow-sm">
          <XCircle className="mx-auto h-12 w-12 text-destructive" />
          <h1 className="mt-5 font-heading text-2xl font-semibold text-foreground">
            Payment not completed
          </h1>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {error ?? "Something went wrong. Please try again."}
          </p>
          <button
            type="button"
            onClick={() => {
              setError(null)
              setStep("pay")
            }}
            className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  )
}
