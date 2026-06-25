# PayHero API Quick Reference

## 📝 API Endpoints

### 1. Initiate Payment (STK Push)

**Endpoint:** `POST /api/payhero/stk`

**Request Body:**
```json
{
  "amount": 2500,
  "phone": "0712345678",
  "programme": "donation"
}
```

**Response (Success):**
```json
{
  "success": true,
  "reference": "MSF-1719226800000-123",
  "checkoutRequestId": "ws_CO_DMZ_123456",
  "programme": "donation"
}
```

**Response (Error):**
```json
{
  "error": "Enter a valid Safaricom number (e.g. 0712345678)."
}
```

**Validation Rules:**
- `amount`: Number ≥ 1
- `phone`: 07XXXXXXXX, 01XXXXXXXX, or 254XXXXXXXXXX format
- `programme`: Optional, stored with payment record

---

### 2. Check Payment Status

**Endpoint:** `GET /api/payhero/status?reference={reference}`

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| reference | string | Yes | Payment reference from initiate endpoint |

**Response:**
```json
{
  "status": "PENDING|SUCCESS|FAILED",
  "raw": "original_payhero_status"
}
```

**Status Meanings:**
- `PENDING`: Payment not yet confirmed
- `SUCCESS`: Payment completed successfully
- `FAILED`: Payment failed or cancelled

**Example:**
```bash
GET /api/payhero/status?reference=MSF-1719226800000-123
```

---

### 3. Payment Callback (Webhook)

**Endpoint:** `POST /api/payhero/callback`

**Sent By:** PayHero servers automatically after payment

**Request Body (from PayHero):**
```json
{
  "external_reference": "MSF-1719226800000-123",
  "status": "COMPLETED|FAILED|PENDING",
  "transaction_id": "TXN_12345",
  "amount": 2500,
  "phone_number": "254712345678",
  "timestamp": "2024-06-24T10:30:00Z"
}
```

**Response:**
```json
{
  "received": true
}
```

**Note:** Always returns 200 OK to acknowledge receipt

---

## 🧪 Testing Examples

### Using cURL

**Initiate Payment:**
```bash
curl -X POST http://localhost:3000/api/payhero/stk \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 2500,
    "phone": "0712345678",
    "programme": "donation"
  }'
```

**Check Status:**
```bash
curl "http://localhost:3000/api/payhero/status?reference=MSF-1719226800000-123"
```

### Using JavaScript/Fetch

**Initiate Payment:**
```javascript
const response = await fetch('/api/payhero/stk', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amount: 2500,
    phone: '0712345678',
    programme: 'donation'
  })
});

const data = await response.json();
const reference = data.reference;
```

**Check Status:**
```javascript
const statusResponse = await fetch(
  `/api/payhero/status?reference=${reference}`
);
const statusData = await statusResponse.json();
console.log('Payment status:', statusData.status);
```

---

## 🔄 Complete Payment Flow

```
1. User submits donation form
   → amount, phone, programme
   
2. Frontend calls POST /api/payhero/stk
   → Receives reference ID
   
3. M-Pesa prompt appears on phone
   
4. Frontend starts polling GET /api/payhero/status
   → Every 5 seconds
   → Max 24 attempts (2 minutes)
   
5. User enters M-Pesa PIN
   
6. PayHero processes payment
   
7. PayHero sends POST to /api/payhero/callback
   → Updates payment status
   
8. Next status poll detects change
   → Shows success screen to user
```

---

## 📊 Payment Status Lifecycle

```
PENDING (Initial)
    ↓
    ├─→ SUCCESS (Payment completed)
    │
    └─→ FAILED (Payment cancelled/failed)
```

**Transition Timeline:**
- T+0s: Payment initiated (PENDING)
- T+1-30s: M-Pesa prompt appears
- T+1-60s: User enters PIN
- T+5-120s: Payment processes
- T+120s: Timeout if no response

---

## ⚙️ Environment Variables Required

```bash
PAYHERO_API_USERNAME=your_username
PAYHERO_API_PASSWORD=your_password
PAYHERO_CHANNEL_ID=your_channel_id
```

Get these from: https://payhero.co.ke/dashboard

---

## 📱 Phone Number Formats Accepted

All these formats work (auto-converted to 254 format):

| Format | Example | Converts To |
|--------|---------|-------------|
| 07XXXXXXXX | 0712345678 | 254712345678 |
| 01XXXXXXXX | 0101234567 | 254101234567 |
| 7XXXXXXXX | 712345678 | 254712345678 |
| 1XXXXXXXX | 101234567 | 254101234567 |
| 254XXXXXXXXXX | 254712345678 | 254712345678 |

---

## ❌ Error Responses

### Invalid Amount
```json
{
  "error": "A valid donation amount is required."
}
```
Status: 400

### Invalid Phone
```json
{
  "error": "Enter a valid Safaricom number (e.g. 0712345678)."
}
```
Status: 400

### PayHero API Error
```json
{
  "error": "Invalid PayHero credentials"
}
```
Status: 500

### Missing Query Parameter
```json
{
  "error": "Missing reference."
}
```
Status: 400

---

## 🎯 Response Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid input parameters |
| 500 | Server Error | PayHero API error or server issue |

---

## 📝 Logging & Monitoring

### View Payment Logs
Check terminal where `npm run dev` is running:

```
[Payment] Created: MSF-1719226800000-123 { phone: '254712345678', amount: 2500, programme: 'donation' }
[PayHero Status] Checking: MSF-1719226800000-123
[Payment] Updated: MSF-1719226800000-123 { status: 'SUCCESS' }
```

### Local Storage Query
Access in-memory storage via API (for debugging):

```javascript
// In terminal/browser console:
// Check what's in payment storage by calling status endpoint
fetch('/api/payhero/status?reference=MSF-1719226800000-123')
  .then(r => r.json())
  .then(console.log)
```

---

## 🔒 Security Notes

- ✅ Credentials stored in `.env.local` (not committed)
- ✅ Phone numbers validated before sending to PayHero
- ✅ Amounts validated (must be > 0)
- ✅ All API calls wrapped in error handling
- ✅ Callback handler acknowledges all requests

**⚠️ Production Considerations:**
- Implement request signing for callbacks
- Add rate limiting to prevent abuse
- Use database instead of in-memory storage
- Add HTTPS enforcement
- Implement CSRF protection

---

## 🆘 Troubleshooting

### "PayHero request failed (401)"
- Check `PAYHERO_API_USERNAME` and `PAYHERO_API_PASSWORD`
- Verify credentials in PayHero dashboard
- Ensure `.env.local` is loaded

### "Missing PAYHERO_CHANNEL_ID"
- Add `PAYHERO_CHANNEL_ID` to `.env.local`
- Get value from PayHero dashboard
- Restart dev server after updating `.env.local`

### "Enter a valid Safaricom number"
- Phone must be 10-12 digits
- Must start with 07, 01, or 254
- Remove spaces and special characters

### "Payment status stuck on PENDING"
- May take up to 2 minutes for confirmation
- Check user entered correct M-Pesa PIN
- Check PayHero dashboard for webhook errors

---

## 📚 Additional Resources

- **PayHero API Docs:** https://payhero.co.ke/developers
- **PayHero Dashboard:** https://payhero.co.ke/dashboard
- **M-Pesa Format Guide:** https://payhero.co.ke/guides

---

**Last Updated:** 2024  
**API Version:** v2  
**PayHero Endpoint:** https://backend.payhero.co.ke/api/v2
