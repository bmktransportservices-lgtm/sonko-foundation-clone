// Simple in-memory payment storage for development
// In production, use a database like Prisma + PostgreSQL

type PaymentRecord = {
  reference: string
  phone: string
  amount: number
  programme?: string
  status: "PENDING" | "SUCCESS" | "FAILED"
  createdAt: string
  updatedAt: string
  checkoutRequestId?: string
}

class PaymentStorage {
  private payments: Map<string, PaymentRecord> = new Map()

  createPayment(
    reference: string,
    phone: string,
    amount: number,
    programme?: string,
    checkoutRequestId?: string,
  ): PaymentRecord {
    const payment: PaymentRecord = {
      reference,
      phone,
      amount,
      programme,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      checkoutRequestId,
    }
    this.payments.set(reference, payment)
    console.log("[Payment] Created:", reference, { phone, amount, programme })
    return payment
  }

  updateStatus(
    reference: string,
    status: "PENDING" | "SUCCESS" | "FAILED",
    data?: Record<string, unknown>,
  ): PaymentRecord | null {
    const payment = this.payments.get(reference)
    if (!payment) return null

    payment.status = status
    payment.updatedAt = new Date().toISOString()
    this.payments.set(reference, payment)
    console.log("[Payment] Updated:", reference, { status, ...data })
    return payment
  }

  getPayment(reference: string): PaymentRecord | null {
    return this.payments.get(reference) ?? null
  }

  getAllPayments(): PaymentRecord[] {
    return Array.from(this.payments.values())
  }

  getPaymentsByStatus(status: string): PaymentRecord[] {
    return Array.from(this.payments.values()).filter((p) => p.status === status)
  }
}

export const paymentStorage = new PaymentStorage()
export type { PaymentRecord }
