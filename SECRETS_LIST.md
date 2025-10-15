# 🔐 Required Environment Variables

## ⚠️ IMPORTANT: Copy These to New Replit
When importing this project to a new Replit account, you MUST manually add these secrets.

### How to Add Secrets in Replit:
1. Open your project
2. Go to **Tools → Secrets** (lock icon)
3. Add each variable below with your actual values

---

## 📋 Complete Secrets List

### Payment Gateway (Paytriot)
```
PAYTRIOT_GATEWAY_URL
PAYTRIOT_MERCHANT_ID
PAYTRIOT_SIGNATURE_KEY
```

### Payment Configuration
```
CALLBACK_URL
RETURN_URL
COUNTRY_CODE
CURRENCY_CODE
REQUEST_TIMEOUT_MS
```

### Statement Information
```
STATEMENT_NARRATIVE_1
STATEMENT_NARRATIVE_2
```

### Database (Auto-created by Replit)
```
DATABASE_URL
```
*This will be automatically created when you add a PostgreSQL database in Replit*

### Email Configuration (Optional)
```
SENDGRID_API_KEY          # If using SendGrid for emails
SENDGRID_FROM_EMAIL       # Your sender email
```

### Session Security (Optional)
```
SESSION_SECRET            # Random string for session encryption
```

---

## 📝 Current Values Reference

**IMPORTANT:** The actual secret values are stored in your current Replit's Secrets panel.

### To Export Your Current Secrets:
1. Go to current Replit project
2. Open **Tools → Secrets**
3. Manually copy each value
4. Save them securely (password manager recommended)
5. Add them to new Replit project

### Example Values Format:
```env
# Payment Gateway
PAYTRIOT_GATEWAY_URL=https://gateway.paytriot.com/api/v1
PAYTRIOT_MERCHANT_ID=your_actual_merchant_id
PAYTRIOT_SIGNATURE_KEY=your_actual_signature_key

# URLs (Replace with your actual domain)
CALLBACK_URL=https://your-repl.replit.dev/api/paytriot/callback
RETURN_URL=https://your-repl.replit.dev/payment-success

# Configuration
COUNTRY_CODE=TR
CURRENCY_CODE=TRY
REQUEST_TIMEOUT_MS=30000

# Statements
STATEMENT_NARRATIVE_1=Turkey E-Visa
STATEMENT_NARRATIVE_2=Visa Application
```

---

## 🚨 Security Checklist

- [ ] Never commit `.env` file to GitHub
- [ ] Keep secrets in password manager
- [ ] Change SESSION_SECRET for each deployment
- [ ] Update CALLBACK_URL and RETURN_URL with actual domain
- [ ] Test payment gateway in sandbox mode first
- [ ] Backup secrets before migration

---

## ✅ Verification

After adding all secrets, verify they're loaded:
```bash
# In Replit Shell
echo $PAYTRIOT_MERCHANT_ID    # Should show your merchant ID
echo $DATABASE_URL            # Should show database connection string
echo $CALLBACK_URL            # Should show callback URL
```

If any variable is empty, it's not configured correctly.

---

## 📞 Need Help?
- Check `.env.example` for format reference
- Review `DEPLOYMENT_GUIDE.md` for setup steps
- All secrets are case-sensitive
