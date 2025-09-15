
# MAKBEL Tire Shop - Deployment Guide

## 🚀 Live Deployment sa Supabase i Vercel

### Korak 1: Supabase Setup
1. Idite na [supabase.com](https://supabase.com)
2. Registrirajte se (besplatno)
3. Kreirajte novi projekt:
   - Naziv: `MAKBEL Tire Shop`
   - Region: `Europe West` (Frankfurt)
   - Database password: generirajte jak password

4. U Supabase projektu:
   - Idite na **Settings** → **Database**
   - Kopirajte **Connection string**

### Korak 2: Database Migracija
1. Zamijenite `DATABASE_URL` u `.env` sa Supabase connection string
2. Pokrenite migraciju:
```bash
cd /home/ubuntu/makbel_tire_shop/app
yarn prisma db push
yarn prisma db seed
```

### Korak 3: Vercel Deployment
1. Push kod na GitHub
2. Idite na [vercel.com](https://vercel.com)
3. Importujte GitHub repo
4. Dodajte Environment Variables:
   - `DATABASE_URL`: Vaš Supabase connection string
   - `NEXTAUTH_SECRET`: NAytjXYqgzUyg2wzBHMd7bZPwBhbJ5Wu
   - `NEXTAUTH_URL`: https://your-app-name.vercel.app

### Korak 4: Custom Domena
1. U Vercel projektu → Settings → Domains
2. Dodajte: `app.makbel.ba` (ili bilo koju drugu)
3. Configurirajte DNS rekorde kod registrara domene

## 📝 Login Podaci za testiranje:
- SuperAdmin: `admin@makbel.ba` / `admin123`
- Manager: `manager@makbel.ba` / `manager123`

## 🔧 Održavanje:
- Backup baze podataka: Supabase automatski backup
- Monitoring: Vercel analytics
- Support: 24/7 via dashboard
