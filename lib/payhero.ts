const PAYHERO_BASE = "https://backend.payhero.co.ke/api/v2"

function getAuthToken() {
  const username = process.env.PAYHERO_API_USERNAME
  const password = process.env.PAYHERO_API_PASSWORD
  if (!username || !password) {
    throw new Error(
      "Missing PayHero credentials. Set PAYHERO_API_USERNAME and PAYHERO_API_PASSWORD.",
    )
  }
  const token = Buffer.from(`${username}:${password}`).toString("base64")
  return `Basic ${token}`
}

/** Normalise a Kenyan phone number to the 2547XXXXXXXX / 2541XXXXXXXX format. */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "")
  // 07XXXXXXXX or 01XXXXXXXX -> 2547... / 2541...
  if (/^0[17]\d{8}$/.test(digits)) {
    return `254${digits.slice(1)}`
  }
  // 7XXXXXXXX or 1XXXXXXXX
  if (/^[17]\d{8}$/.test(digits)) {
    return `254${digits}`
  }
  // already 2547XXXXXXXX / 2541XXXXXXXX
  if (/^254[17]\d{8}$/.test(digits)) {
    return digits
  }
  return null
}

type StkPushArgs = {
  amount: number
  phone: string
  reference: string
  callbackUrl: string
}

export async function initiateStkPush({
  amount,
  phone,
  reference,
  callbackUrl,
}: StkPushArgs) {
  const channelId = process.env.PAYHERO_CHANNEL_ID
  if (!channelId) {
    throw new Error("Missing PAYHERO_CHANNEL_ID environment variable.")
  }

  const url = `${PAYHERO_BASE}/payments`
  const payload = {
    amount,
    phone_number: phone,
    channel_id: Number(channelId),
    provider: "m-pesa",
    external_reference: reference,
    callback_url: callbackUrl,
  }

  console.log("[PayHero STK] URL:", url)
  console.log("[PayHero STK] Payload:", JSON.stringify(payload))
  console.log("[PayHero STK] Auth Header:", getAuthToken().substring(0, 20) + "...")

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: getAuthToken(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => ({}))
  console.log("[PayHero STK] Response Status:", res.status)
  console.log("[PayHero STK] Response:", JSON.stringify(data))
  if (!res.ok) {
    console.error("[PayHero STK] Full Error Response:", data)
    throw new Error(
      data?.error_message || data?.message || `PayHero request failed (${res.status})`,
    )
  }
  return data as {
    success?: boolean
    status?: string
    reference?: string
    CheckoutRequestID?: string
  }
}

export async function getTransactionStatus(reference: string) {
  const res = await fetch(
    `${PAYHERO_BASE}/transaction-status?reference=${encodeURIComponent(reference)}`,
    {
      method: "GET",
      headers: { Authorization: getAuthToken() },
      cache: "no-store",
    },
  )
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.message || `PayHero status request failed (${res.status})`)
  }
  return data as { status?: string; [key: string]: unknown }
}
