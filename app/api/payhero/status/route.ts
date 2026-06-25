import { type NextRequest, NextResponse } from "next/server"
import { getTransactionStatus } from "@/lib/payhero"
import { paymentStorage } from "@/lib/payment-storage"

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference")
  if (!reference) {
    return NextResponse.json({ error: "Missing reference." }, { status: 400 })
  }

  try {
    // First check local storage
    const localPayment = paymentStorage.getPayment(reference)
    if (localPayment?.status === "SUCCESS" || localPayment?.status === "FAILED") {
      return NextResponse.json({ status: localPayment.status, source: "local" })
    }

    // Otherwise query PayHero API
    const data = await getTransactionStatus(reference)
    const raw = String(data.status ?? "").toUpperCase()

    let status: "PENDING" | "SUCCESS" | "FAILED" = "PENDING"
    if (["SUCCESS", "COMPLETED", "PAID"].includes(raw)) {
      status = "SUCCESS"
    } else if (["FAILED", "CANCELLED", "CANCELED", "ERROR"].includes(raw)) {
      status = "FAILED"
    }

    // Update local storage with latest status
    if (localPayment) {
      paymentStorage.updateStatus(reference, status)
    }

    return NextResponse.json({ status, raw })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch status."
    console.log("[PayHero Status] Error:", message)
    return NextResponse.json({ status: "PENDING", error: message })
  }
}
