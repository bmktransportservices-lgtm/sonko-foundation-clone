import { type NextRequest, NextResponse } from "next/server"
import { initiateStkPush, normalizePhone } from "@/lib/payhero"
import { paymentStorage } from "@/lib/payment-storage"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { amount, phone, programme } = body as {
      amount?: number
      phone?: string
      programme?: string
    }

    const numericAmount = Number(amount)
    if (!numericAmount || numericAmount < 1) {
      return NextResponse.json(
        { error: "A valid donation amount is required." },
        { status: 400 },
      )
    }

    const normalized = normalizePhone(String(phone ?? ""))
    if (!normalized) {
      return NextResponse.json(
        { error: "Enter a valid Safaricom number (e.g. 0712345678)." },
        { status: 400 },
      )
    }

    const reference = `MSF-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    const callbackBaseUrl =
      process.env.APP_URL?.trim() ||
      process.env.NEXT_PUBLIC_APP_URL?.trim() ||
      req.nextUrl.origin
    const callbackUrl = new URL("/api/payhero/callback", callbackBaseUrl).toString()

    // Create payment record before initiating STK
    paymentStorage.createPayment(reference, normalized, numericAmount, programme)

    const result = await initiateStkPush({
      amount: Math.round(numericAmount),
      phone: normalized,
      reference,
      callbackUrl,
    })

    // Update with checkout request ID if provided
    if (result.CheckoutRequestID) {
      paymentStorage.updateStatus(reference, "PENDING", {
        checkoutRequestId: result.CheckoutRequestID,
      })
    }

    return NextResponse.json({
      success: true,
      reference: result.reference ?? reference,
      checkoutRequestId: result.CheckoutRequestID ?? null,
      programme: programme ?? null,
    })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to initiate payment."
    console.log("[PayHero STK] Error:", message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
