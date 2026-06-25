import { type NextRequest, NextResponse } from "next/server"
import { paymentStorage } from "@/lib/payment-storage"

// PayHero POSTs the payment result here. Acknowledge receipt so PayHero
// stops retrying. The client polls /api/payhero/status for the final state.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    console.log("[PayHero Callback] Received:", JSON.stringify(body))

    const reference = body?.external_reference
    if (!reference) {
      console.warn("[PayHero Callback] Missing external_reference")
      return NextResponse.json({ received: true })
    }

    // Extract status from PayHero response
    const rawStatus = String(body?.status ?? "").toUpperCase()
    let status: "PENDING" | "SUCCESS" | "FAILED" = "PENDING"

    if (["SUCCESS", "COMPLETED", "PAID", "CONFIRMED"].includes(rawStatus)) {
      status = "SUCCESS"
    } else if (["FAILED", "CANCELLED", "CANCELED", "ERROR"].includes(rawStatus)) {
      status = "FAILED"
    }

    // Update payment record
    const payment = paymentStorage.updateStatus(reference, status, {
      rawStatus,
      transactionId: body?.transaction_id,
      timestamp: body?.timestamp,
    })

    if (payment) {
      console.log(
        `[PayHero Callback] Payment ${reference} updated to ${status}`,
      )
    }
  } catch (err) {
    console.error("[PayHero Callback] Error:", err)
  }

  // Always acknowledge receipt
  return NextResponse.json({ received: true })
}
