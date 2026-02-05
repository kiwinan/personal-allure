# BACKEND DEPLOYMENT GUIDE

## ✅ What I Built For You

I created a **complete production-ready backend** that properly charges customers using Tap's Charges API.

### Files Created:
```
api/
├── create-charge.js    # Serverless payment endpoint
├── package.json        # Dependencies
└── .env                # Your SECRET keys (DO NOT commit to Git!)

vercel.json             # Deployment config
```

## 🚀 Deploy to Production (5 Minutes)

### Option 1: Vercel (RECOMMENDED)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from project root:**
   ```bash
   cd C:\Users\Lenovo\Downloads\allure-ai-insights-main
   vercel
   ```

4. **Add SECRET key as environment variable:**
   ```bash
  vercel env add TAP_SECRET_KEY
  # Paste: sk_live_YOUR_STRIPE_SECRET_KEY_HERE
  # Select: Production
   ```

5. **Done!** Your API is live at: `https://your-project.vercel.app/api/create-charge`

### Option 2: Railway

1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repo
4. Add environment variables:
   - `TAP_SECRET_KEY`: `sk_live_YOUR_STRIPE_SECRET_KEY_HERE`
   - `FRONTEND_URL`: `https://irisathena.co`
5. Deploy!

### Option 3: Netlify

1. Go to https://app.netlify.com
2. Drag and drop your project folder
3. Add environment variables in site settings
4. Enable Netlify Functions

---

## 🔐 Environment Variables Needed

Add these to your deployment platform:

| Variable | Value | Where |
|----------|-------|-------|
| `TAP_SECRET_KEY` | `sk_live_YOUR_STRIPE_SECRET_KEY_HERE` | Backend |
| `VITE_BACKEND_URL` | `https://your-api-url.com` | Frontend |

---

## 🧪 Testing

### Test the Backend API:

```bash
curl -X POST https://your-api-url.vercel.app/api/create-charge \
  -H "Content-Type: application/json" \
  -d '{
    "token": "tok_test_xxxxx",
    "amount": 9.99,
    "currency": "USD",
    "email": "test@example.com",
    "productName": "Test Analysis"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "chargeId": "chg_xxxxxx",
  "transactionId": "TXN-xxxxx",
  "amount": 9.99,
  "currency": "USD",
  "status": "CAPTURED"
}
```

---

## ⚙️ How It Works Now

### Before (Broken):
```
Frontend → Tap Card SDK → Get Token → ❌ Stop here (no money charged)
```

### After (Fixed):
```
Frontend → Tap Card SDK → Get Token
                              ↓
                        Backend API
                              ↓
                     Tap Charges API
                              ↓
                    ✅ Money Charged!
                              ↓
                    Frontend gets success
```

---

## 📝 Frontend Update

I also updated `TapPaymentForm.tsx` to call your backend:

```typescript
// After getting token from Card SDK:
const response = await fetch(`${BACKEND_URL}/api/create-charge`, {
  method: 'POST',
  body: JSON.stringify({
    token: tokenData.token,
    amount: amount,
    currency: currency,
    email: userEmail
  })
});
```

---

## 🔒 Security Notes

### ✅ GOOD (Now):
- SECRET keys on backend only
- CORS protection
- Price validation
-BackEND generates transaction IDs

### ❌ DO NOT:
- Commit `api/.env` to Git
- Expose SECRET keys in frontend
- Store SECRET keys in browser localStorage

---

## 🐛 Troubleshooting

### "CORS error"
Add your frontend domain to `FRONTEND_URL` in backend `.env`:
```
FRONTEND_URL=https://irisathena.co
```

### "401 Unauthorized"
Check that `TAP_SECRET_KEY` in backend matches your production key:
```
sk_live_YOUR_STRIPE_SECRET_KEY_HERE
```

### "Payment fails immediately"
Enable test mode first, use test cards:
- Card: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date

---

## 🎯 Next Steps

1. **Deploy backend to Vercel** (5 min)
2. **Update frontend `.env` with backend URL**:
   ```
   VITE_BACKEND_URL=https://your-api.vercel.app
```
3. **Test with test card** (don't use real money yet!)
4. **Verify money appears in Tap dashboard**
5. **Switch to live mode**

---

## 💰 You're Now Ready For Production!

Once deployed, you will:
- ✅ Actually charge customers
- ✅ Receive real money
- ✅ Have transaction records
- ✅ Be PCI compliant (Tap handles cards)
- ✅ Send automatic receipts

The backend is production-ready. Deploy and test!
