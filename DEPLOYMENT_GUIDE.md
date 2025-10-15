# 🚀 Turkey E-Visa System - Complete Deployment Guide

## 📦 What's Included
- ✅ Complete source code
- ✅ Database schema & backup (`database_backup.sql`)
- ✅ Environment variables template (`.env.example`)
- ✅ All dependencies configured

## 🔧 Quick Setup (Replit)

### Step 1: Import Project
1. Go to your new Replit account
2. Click **"+ Create Repl"**
3. Select **"Import from GitHub"**
4. Connect your GitHub account
5. Select repository: `gystndmr/GETVISA`
6. Click **"Import"**

### Step 2: Setup Database
1. In Replit, go to **Tools → Database**
2. Click **"Create PostgreSQL Database"**
3. Open Shell and run:
```bash
psql $DATABASE_URL < database_backup.sql
```

### Step 3: Configure Environment Variables
Go to **Tools → Secrets** and add these:

#### Required Secrets:
```
DATABASE_URL              # Auto-created by Replit
PAYTRIOT_GATEWAY_URL      # Your payment gateway URL
PAYTRIOT_MERCHANT_ID      # Your merchant ID
PAYTRIOT_SIGNATURE_KEY    # Your signature key
CALLBACK_URL              # https://your-repl.replit.dev/api/paytriot/callback
RETURN_URL                # https://your-repl.replit.dev/payment-success
COUNTRY_CODE              # TR
CURRENCY_CODE             # TRY
REQUEST_TIMEOUT_MS        # 30000
STATEMENT_NARRATIVE_1     # Turkey E-Visa
STATEMENT_NARRATIVE_2     # Visa Application
```

#### Optional Secrets:
```
SENDGRID_API_KEY         # For email notifications
SENDGRID_FROM_EMAIL      # info@getvisa.tr
SESSION_SECRET           # Random string for sessions
```

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Run Database Migration
```bash
npm run db:push --force
```

### Step 6: Start Application
```bash
npm run dev
```

## 🌐 Alternative Deployment (VPS/Heroku)

### Prerequisites
- Node.js 20+
- PostgreSQL database
- Domain name (optional)

### Setup Steps:
```bash
# 1. Clone repository
git clone https://github.com/gystndmr/GETVISA.git
cd GETVISA

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env

# 4. Edit .env with your credentials
nano .env

# 5. Import database
psql $DATABASE_URL < database_backup.sql

# 6. Build project
npm run build

# 7. Start production server
npm start
```

## 📊 Database Information

### Tables Included:
- `countries` - Country eligibility data (206 countries)
- `applications` - Visa applications
- `insurance_applications` - Insurance applications
- `chat_messages` - Customer support chat
- All indexes and constraints

### Data Included:
- ✅ 206 Countries with e-visa eligibility
- ✅ Application history
- ✅ Insurance products
- ✅ Chat messages

## 🔐 Admin Access
- **URL:** `/admin`
- **Default Password:** `admin123`
- **Change immediately after first login!**

## ⚙️ Payment Configuration

### Paytriot Integration:
1. Get merchant credentials from Paytriot
2. Add to environment variables
3. Update CALLBACK_URL with your domain
4. Test with small transaction

### 3D Secure:
- Automatically configured
- TermUrl: `/api/paytriot/3ds-callback`
- ACS redirect handled automatically

## 🧪 Testing

### Local Testing:
```bash
npm run dev
```
Visit: `http://localhost:5000`

### Production Testing:
1. Test visa application flow
2. Test payment with test card
3. Verify 3DS authentication
4. Check admin panel access
5. Test email notifications

## 📝 Important Notes

1. **Security:**
   - Change admin password immediately
   - Keep `.env` file secure (never commit to Git)
   - Use HTTPS in production

2. **Database:**
   - Backup regularly
   - Use `pg_dump` for backups
   - Test restore process

3. **Monitoring:**
   - Check application logs
   - Monitor payment transactions
   - Track failed payments

## 🆘 Troubleshooting

### Database Connection Error:
```bash
# Check DATABASE_URL is set
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"
```

### Payment Errors:
- Verify Paytriot credentials
- Check callback URL is accessible
- Review server logs for errors

### Build Errors:
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

## 📞 Support
- GitHub Issues: [Create Issue](https://github.com/gystndmr/GETVISA/issues)
- Email: support@getvisa.tr

## 🎉 You're Ready!
Your Turkey E-Visa system is now deployed and ready to process applications!
