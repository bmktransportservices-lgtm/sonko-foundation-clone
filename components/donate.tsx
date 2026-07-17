"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, Loader2, Phone, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const amounts = [1000, 2500, 5000, 10000]

type Step = "form" | "phone" | "processing" | "success" | "failed"

export function Donate() {
  const [step, setStep] = useState<Step>("form")
  const [selected, setSelected] = useState<number>(2500)
  const [custom, setCustom] = useState("")
  const [frequency, setFrequency] = useState<"once" | "monthly">("once")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const activeAmount = custom ? Number(custom) : selected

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

  async function handleDonate() {
    if (!phone.trim() || phone.trim().length < 9) {
      setError("Enter a valid Safaricom number (e.g. 0712345678).")
      setStep("phone")
      return
    }

    if (!activeAmount || activeAmount < 1) {
      setError("Enter a valid donation amount before continuing.")
      setStep("form")
      return
    }

    setError(null)
    setSubmitting(true)

    try {
      const res = await fetch("/api/payhero/stk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: activeAmount,
          phone,
          programme: "donation",
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Could not start the payment.")
        setSubmitting(false)
        setStep("phone")
        return
      }

      setStep("processing")
      setSubmitting(false)
      pollStatus(data.reference)
    } catch {
      setError("Network error. Please check your connection and try again.")
      setSubmitting(false)
      setStep("phone")
    }
  }

  return (
    <section id="donate" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground/70">
              Ways to Give
            </span>
            <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              Your gift becomes someone&apos;s new beginning.
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Every shilling goes directly to the families and communities we
              serve. Choose an amount and help us turn compassion into lasting
              opportunity.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "KES 1,000 provides a week of meals for a family.",
                "KES 5,000 covers a term of school supplies for a child.",
                "KES 10,000 funds a mobile health visit for a village.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full fill-accent bg-accent text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
            {/* Step: form */}
            {step === "form" && (
              <>
                <div className="grid grid-cols-2 gap-2 rounded-full bg-muted p-1">
                  {(["once", "monthly"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFrequency(f)}
                      className={`rounded-full py-2 text-sm font-semibold capitalize transition-colors ${
                        frequency === f
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f === "once" ? "One-time" : "Monthly"}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {amounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setSelected(amount)
                        setCustom("")
                      }}
                      className={`rounded-xl border px-4 py-3 text-base font-semibold transition-colors ${
                        !custom && selected === amount
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border bg-card text-foreground hover:border-primary/40"
                      }`}
                    >
                      KES {amount.toLocaleString()}
                    </button>
                  ))}
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="custom-amount"
                    className="mb-1.5 block text-sm font-medium text-muted-foreground"
                  >
                    Or enter a custom amount
                  </label>
                  <div className="flex items-center rounded-xl border border-border bg-card px-3 focus-within:border-primary">
                    <span className="text-sm font-semibold text-muted-foreground">
                      KES
                    </span>
                    <input
                      id="custom-amount"
                      type="number"
                      min={0}
                      inputMode="numeric"
                      value={custom}
                      onChange={(e) => setCustom(e.target.value)}
                      placeholder="0"
                      className="w-full bg-transparent px-2 py-3 text-base font-semibold text-foreground outline-none"
                    />
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={() => {
                    if (!activeAmount || activeAmount < 1) {
                      setError("Enter a valid donation amount before continuing.")
                      return
                    }
                    setError(null)
                    setStep("phone")
                  }}
                  className="mt-5 w-full rounded-full bg-accent text-base font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  Donate KES {Math.max(activeAmount || 0, 0).toLocaleString()}
                  {frequency === "monthly" ? " / month" : ""}
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Secure giving. The African Village Foundation is a registered nonprofit.
                </p>
              </>
            )}

            {/* Step: phone */}
            {step === "phone" && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setStep("form")
                    setError(null)
                  }}
                  className="mb-4 inline-flex text-sm font-semibold text-primary hover:underline"
                >
                  ← Back to amount
                </button>

                <h3 className="text-lg font-semibold text-foreground">
                  Enter your M-Pesa number
                </h3>

                <label
                  htmlFor="phone"
                  className="mt-4 flex items-center gap-2 text-sm font-semibold text-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" /> M-Pesa Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07XXXXXXXX or 01XXXXXXXX"
                  className="mt-2 w-full rounded-full border border-border bg-card px-5 py-3.5 text-base text-foreground outline-none focus:border-primary"
                />

                {error && (
                  <p className="mt-3 text-sm font-medium text-destructive">
                    {error}
                  </p>
                )}

                <Button
                  size="lg"
                  disabled={submitting || phone.trim().length < 9}
                  onClick={handleDonate}
                  className="mt-5 w-full flex items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
                  {submitting ? "Sending prompt..." : "Pay Donation via M-Pesa"}
                </Button>
              </>
            )}

            {/* Step: processing */}
            {step === "processing" && (
              <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Check your phone
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We&apos;ve sent an M-Pesa prompt for{" "}
                  <span className="font-semibold text-foreground">
                    KES {activeAmount.toLocaleString()}
                  </span>
                  . Enter your PIN to confirm.
                </p>
              </div>
            )}

            {/* Step: success */}
            {step === "success" && (
              <div className="text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Donation received. Asante sana!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your generous donation of KES {activeAmount.toLocaleString()}{" "}
                  has been confirmed. Thank you for supporting the families we
                  serve.
                </p>
                <Button
                  size="lg"
                  onClick={() => {
                    setStep("form")
                    setPhone("")
                    setCustom("")
                    setSelected(2500)
                    setError(null)
                  }}
                  className="mt-5 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Donate again
                </Button>
              </div>
            )}

            {/* Step: failed */}
            {step === "failed" && (
              <div className="text-center">
                <XCircle className="mx-auto h-12 w-12 text-destructive" />
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Payment not completed
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {error ?? "Something went wrong. Please try again."}
                </p>
                <Button
                  size="lg"
                  onClick={() => {
                    setStep("phone")
                    setError(null)
                  }}
                  className="mt-5 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Try again
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
