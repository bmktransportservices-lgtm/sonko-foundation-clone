# PayHero Integration - Setup & Testing Guide

## ✅ What Has Been Done

### 1. **PayHero API Integration**
- ✅ Implemented PayHero library with phone normalization and STK push
- ✅ Created API endpoints for payment initiation and status checking
- ✅ Enhanced callback handler to store and track payments
- ✅ Added payment storage system for tracking transactions

### 2. **Backend Improvements**
- ✅ `/app/api/payhero/stk/route.ts` - STK push payment initiation
- ✅ `/app/api/payhero/callback/route.ts` - Webhook callback handler
- ✅ `/app/api/payhero/status/route.ts` - Payment status checking
- ✅ `/lib/payment-storage.ts` - In-memory payment tracking

### 3. **Frontend Integration**
- ✅ Complete donation flow with multi-step process
- ✅ Phone number input and validation
- ✅ Payment status polling
- ✅ Success/failure screens
- ✅ Error handling and user feedback

### 4. **Environment Configuration**
- ✅ `.env.local` template created
- ✅ `.env.example` with required variables documented

## 🚀 Quick Start

### Step 1: Set Up PayHero Credentials

Edit `.env.local` and add your PayHero credentials:

```bash
PAYHERO_API_USERNAME=your_payhero_username
PAYHERO_API_PASSWORD=your_payhero_password
PAYHERO_CHANNEL_ID=your_channel_id
```

Get these from your PayHero dashboard: https://payhero.co.ke

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 🧪 Testing Guide

### Test the Donation Flow

1. **Navigate to Donation Section**
   - Go to `http://localhost:3000/`
   - Scroll to "Ways to Give" section
   - Click "Donate KES..." button

2. **Fill in Donation Details**
   - Select a donation amount (1,000 / 2,500 / 5,000 / 10,000)
   - Or enter a custom amount
   - Choose One-time or Monthly
   - Click "Donate" button

3. **Enter M-Pesa Number**
   - Enter a valid Safaricom M-Pesa number:
     - Format: `07XXXXXXXX` or `01XXXXXXXX`
     - Example: `0712345678` or `0101234567`
   - Click "Pay Donation via M-Pesa"

4. **Verify Payment Processing**
   - You'll see "Check your phone" with loading spinner
   - The app polls payment status every 5 seconds
   - For up to 2 minutes

5. **Expected Outcomes**

   **Success Scenario:**
   - M-Pesa prompt appears on phone
   - User enters PIN
   - Payment completes
   - App shows "Donation received. Asante sana!"

   **Failure Scenario:**
   - Payment cancelled
   - Timeout (no response in 2 minutes)
   - Network error
   - App shows error message with "Try again" button

### Test the Apply Flow

1. **Navigate to Programs**
   - Go to `http://localhost:3000/`
   - Scroll to "Our Impact" section
   - Click on any program card

2. **Select Contribution Tier**
   - Choose from available tiers (5,000 - 30,000 KES)
   - Each tier shows assistance amount and fee
   - Click "Continue"

3. **Complete Payment**
   - Enter M-Pesa number
   - Click "Pay Donation via M-Pesa"
   - Follow same process as donation flow

## 📊 Payment Storage & Logging

### View Payment Records

When a payment is initiated, logs appear in terminal:

```
[Payment] Created: MSF-1719226800000-123 { phone: '254712345678', amount: 2500, programme: 'donation' }
[Payment] Updated: MSF-1719226800000-123 { status: 'SUCCESS', ... }
```

### Monitor API Endpoints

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

**Check Payment Status:**
```bash
curl http://localhost:3000/api/payhero/status?reference=MSF-1719226800000-123
```

**Expected Response:**
```json
{
  "status": "PENDING|SUCCESS|FAILED",
  "raw": "payment_status_from_payhero"
}
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PAYHERO_API_USERNAME` | PayHero API username | ✅ Yes |
| `PAYHERO_API_PASSWORD` | PayHero API password | ✅ Yes |
| `PAYHERO_CHANNEL_ID` | PayHero channel ID | ✅ Yes |

## 📱 Testing with Different M-Pesa Numbers

- **Production:** Use real Safaricom M-Pesa numbers
- **Testing:** Contact PayHero for test credentials and test M-Pesa numbers
- **Format:** Must be `07XXXXXXXX`, `01XXXXXXXX`, or `254717XXXXXX`

## 🐛 Troubleshooting

### Environment Variables Not Loading
- Make sure `.env.local` is in project root
- Restart dev server after changing `.env.local`
- Check variable format: no extra spaces

### M-Pesa Number Validation Fails
- Use format: `07XXXXXXXX` or `01XXXXXXXX`
- Ensure it's a valid Safaricom number
- Check for extra spaces or characters

### Payment Status Stuck on "Check Your Phone"
- Check PayHero credentials are correct
- Verify network connectivity
- Check browser console for errors
- Timeout is 2 minutes (120 seconds)

### "Failed to initiate payment" Error
- Verify PayHero credentials
- Check PAYHERO_CHANNEL_ID is set
- Ensure callback URL is accessible
- Check PayHero dashboard for any issues

## 📈 Features Implemented

### ✅ Payment Processing
- STK Push initiation with M-Pesa
- Real-time payment status polling
- Callback webhook handling
- Transaction reference tracking

### ✅ User Experience
- Multi-step donation/apply flow
- Phone number validation
- Loading states and spinners
- Success/failure screens
- Error messages with retry

### ✅ Backend Features
- Payment record storage
- Detailed logging
- Error handling
- Callback verification

## 🎯 Next Steps for Production

1. **Database Integration**
   - Replace in-memory `payment-storage` with real database (Prisma + PostgreSQL)
   - Store transaction details permanently
   - Add payment history tracking

2. **Email Notifications**
   - Send confirmation emails to donors
   - Send admin notifications for new donations
   - Receipt generation

3. **Dashboard**
   - Admin dashboard to view donations
   - Payment analytics and reports
   - Donor management

4. **Additional Payment Methods**
   - Bank transfer integration
   - Credit card payments
   - PayPal integration

5. **Security**
   - Implement request signing for callbacks
   - Add CSRF protection
   - Rate limiting on API endpoints
   - Input validation and sanitization

## 📞 Support

For PayHero API issues, visit: https://payhero.co.ke/developers
For Next.js help, visit: https://nextjs.org/docs

---

**App Status:** ✅ Ready for testing with PayHero credentials
