
# GitHub Setup za MAKBEL Tire Shop

## 1. Kreirajte GitHub repo ručno:
- Idite na https://github.com/nediminbound-dotcom
- Kliknite "New repository"
- Naziv: `makbel-tire-shop`
- Description: `MAKBEL Tire Shop Management System`
- Public ili Private (vaš izbor)
- Ne dodavajte README, .gitignore ili licencu (već postoje)
- Kliknite "Create repository"

## 2. Zatim pokrenite ove komande:
```bash
cd /home/ubuntu/makbel_tire_shop
git remote set-url origin https://github.com/nediminbound-dotcom/makbel-tire-shop.git
git push -u origin master
```

## 3. Vercel Deployment:
- Idite na https://vercel.com
- Login sa GitHub accountom
- Kliknite "New Project"
- Import `makbel-tire-shop` repo
- Add Database → Postgres
- Deploy!
