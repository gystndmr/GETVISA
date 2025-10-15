# 🇹🇷 Turkey E-Visa Application System

Complete web application for processing Turkey e-visa applications with integrated payment gateway and admin management.

## ✨ Features

- 🌍 **Multi-Country Support**: 206+ countries with eligibility checking
- 💳 **Paytriot Payment Integration**: Secure payment processing with 3D Secure
- 📧 **Email Notifications**: Automated application confirmations via SendGrid
- 🛡️ **Travel Insurance**: Integrated insurance marketplace
- 👨‍💼 **Admin Dashboard**: Comprehensive application management
- 💬 **Live Chat Support**: Real-time customer support system
- 🌐 **Multi-Language**: English, Turkish, French, German, Spanish, Arabic

## 🚀 Quick Start

### Option 1: Import to Replit (Recommended)

1. **Fork/Clone this repository to GitHub**
2. **Import to Replit:**
   - Go to [Replit](https://replit.com)
   - Click "+ Create Repl"
   - Select "Import from GitHub"
   - Choose this repository
   - Click "Import"

3. **Setup Database:**
   ```bash
   # In Replit Shell:
   psql $DATABASE_URL < database_backup.sql
   ```

4. **Configure Secrets:**
   - Go to Tools → Secrets
   - Add all variables from `SECRETS_LIST.md`
   - See `.env.example` for format

5. **Run:**
   ```bash
   npm install
   npm run dev
   ```

### Option 2: Local/VPS Deployment

```bash
# Clone repository
git clone https://github.com/gystndmr/GETVISA.git
cd GETVISA

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your credentials

# Import database
psql $DATABASE_URL < database_backup.sql

# Run development
npm run dev

# Or build for production
npm run build
npm start
```

## 📦 What's Included

### Code
- ✅ Complete React + TypeScript frontend
- ✅ Express.js backend with PostgreSQL
- ✅ Payment gateway integration (Paytriot)
- ✅ Email system (SendGrid)
- ✅ Admin panel with authentication
- ✅ Live chat system

### Database
- ✅ Full schema export (`database_backup.sql`)
- ✅ 206 countries with e-visa eligibility
- ✅ Application management tables
- ✅ Insurance products
- ✅ Chat messages

### Documentation
- ✅ Complete deployment guide (`DEPLOYMENT_GUIDE.md`)
- ✅ Environment setup instructions (`SECRETS_LIST.md`)
- ✅ Environment template (`.env.example`)

## 🔐 Required Environment Variables

See `SECRETS_LIST.md` for complete list. Key variables:

```env
DATABASE_URL              # PostgreSQL connection
PAYTRIOT_GATEWAY_URL     # Payment gateway
PAYTRIOT_MERCHANT_ID     # Merchant ID
PAYTRIOT_SIGNATURE_KEY   # Signature key
CALLBACK_URL             # Payment callback
RETURN_URL               # Success redirect
```

## 🗄️ Database Schema

### Main Tables:
- `countries` - Country eligibility data
- `applications` - Visa applications
- `insurance_applications` - Insurance purchases
- `chat_messages` - Support messages

### Import Instructions:
```bash
# Restore complete database
psql $DATABASE_URL < database_backup.sql

# Or run migrations
npm run db:push --force
```

## 👨‍💼 Admin Access

- **URL:** `https://your-domain.com/admin`
- **Default Password:** `admin123`
- **⚠️ Change immediately after first login!**

### Admin Features:
- View all applications (visa & insurance)
- Search and filter applications
- Send email notifications
- Live chat support
- Statistics dashboard
- Application status management

## 💳 Payment Configuration

### Paytriot Setup:
1. Get merchant credentials from Paytriot
2. Add to environment variables:
   ```
   PAYTRIOT_MERCHANT_ID
   PAYTRIOT_SIGNATURE_KEY
   PAYTRIOT_GATEWAY_URL
   ```
3. Update callback URLs:
   ```
   CALLBACK_URL=https://your-domain.com/api/paytriot/callback
   RETURN_URL=https://your-domain.com/payment-success
   ```

### 3D Secure:
- Automatically enabled
- Handles ACS authentication
- Redirects after verification

## 🧪 Testing

### Run Development Server:
```bash
npm run dev
# Visit http://localhost:5000
```

### Test Checklist:
- [ ] Homepage loads correctly
- [ ] Country selection works
- [ ] Visa application form submits
- [ ] Payment processing completes
- [ ] 3DS authentication works
- [ ] Admin panel accessible
- [ ] Email notifications send
- [ ] Chat system functional

## 📁 Project Structure

```
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities
├── server/              # Express backend
│   ├── paytriot/        # Payment integration
│   ├── routes.ts        # API routes
│   └── storage.ts       # Database layer
├── shared/              # Shared types
│   └── schema.ts        # Database schema
├── database_backup.sql  # Full database export
├── .env.example         # Environment template
└── DEPLOYMENT_GUIDE.md  # Setup instructions
```

## 🛠️ Tech Stack

### Frontend:
- React 18 + TypeScript
- Wouter (routing)
- TanStack Query (state)
- Tailwind CSS + shadcn/ui
- React Hook Form + Zod

### Backend:
- Node.js + Express
- PostgreSQL (Neon)
- Drizzle ORM
- Paytriot Payment Gateway
- SendGrid Email

## 📝 Important Notes

### Security:
- Never commit `.env` file
- Change admin password immediately
- Use HTTPS in production
- Keep secrets in password manager

### Database:
- Backup regularly with `pg_dump`
- Test restore process
- Monitor disk usage

### Deployment:
- Use environment variables for configs
- Test payment in sandbox mode first
- Monitor application logs
- Set up error tracking

## 🆘 Troubleshooting

### Database Connection Error:
```bash
echo $DATABASE_URL  # Verify it's set
psql $DATABASE_URL -c "SELECT 1"  # Test connection
```

### Payment Errors:
- Verify Paytriot credentials
- Check callback URL is accessible
- Review logs for detailed errors

### Build Errors:
```bash
rm -rf node_modules dist
npm install
npm run build
```

## 📞 Support

- **GitHub Issues:** [Create Issue](https://github.com/gystndmr/GETVISA/issues)
- **Documentation:** See `DEPLOYMENT_GUIDE.md`
- **Secrets Setup:** See `SECRETS_LIST.md`

## 📄 License

Proprietary - All rights reserved

## 🎉 Ready to Deploy!

Follow `DEPLOYMENT_GUIDE.md` for complete step-by-step instructions.

---

**Built with ❤️ for Turkey E-Visa Processing**
