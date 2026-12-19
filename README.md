# Sign Click Graphix — Website

Premium corporate website for **Sign Click Graphix** (signage, digital printing, corporate branding, ACM cladding, fabrication & installation — Karachi).

Full-stack **Next.js 15** app: public website + REST APIs + PostgreSQL database + admin panel.

## Features

**Website**
- Home (hero slider, services, featured work, why-us, process, facility, client logos, maps), About, Services (+ one SEO page per service), Portfolio (filters + lightbox), Facility, Clients, Contact, Get a Quote
- Orange / black / white theme matching the logo, fully responsive (mobile menu, touch-friendly)
- Floating **WhatsApp** button, click-to-call, WhatsApp links on every service
- **Quotation form** with file attachment (artwork / site photo), spam protection, optional email notification
- Google Maps for office & Urdu Bazaar outlet with "Directions" buttons
- **SEO**: per-page titles & descriptions, Open Graph, `sitemap.xml`, `robots.txt`, LocalBusiness JSON-LD, Search Console verification field

**Admin panel** — `/admin`
- Dashboard with latest enquiries and quick actions
- **Site Settings**: logo (light & dark), favicon, company name, phone, WhatsApp, emails, addresses, map locations, business hours, social links, homepage text & stats, about page, SEO
- Manage **Homepage slider, Services, Portfolio, Clients, Machinery, Testimonials** (add / edit / delete / hide / reorder, image upload)
- **Enquiries**: status (New / Contacted / Quoted / Won / Closed), notes, attachment viewing, reply by WhatsApp / call / email, CSV export
- **Website Health**: checks database, settings and security, then live-tests every page, API and image
- **Account**: change login email / password, add more admins

**APIs**
`GET /api/services`, `/api/projects`, `/api/clients`, `/api/machines`, `/api/settings`, `/api/health` · `POST /api/enquiry`

## Deploy on Vercel

1. **Create a PostgreSQL database** — easiest: Vercel dashboard → Storage → **Neon** (free). Connect it to the project; it adds `DATABASE_URL` automatically.
2. **Import this GitHub repo** in Vercel (framework: Next.js — no other settings needed).
3. Add **Environment Variables** (Project → Settings → Environment Variables):

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (added by Neon integration — `POSTGRES_URL` / `POSTGRES_PRISMA_URL` names are also accepted) |
| `DIRECT_URL` | *optional* — non-pooled connection string (falls back to `DATABASE_URL_UNPOOLED` / `DATABASE_URL`) |
| `AUTH_SECRET` | *optional* — long random string; if empty a private key is derived from the database credentials |
| `ADMIN_EMAIL` | *optional* — first admin email (default `admin@signclickgraphix.com`) |
| `ADMIN_PASSWORD` | *optional* — first admin password (default `ChangeMe@123`, change it after login) |
| `NEXT_PUBLIC_SITE_URL` | *optional* — `https://your-domain.com` (defaults to the Vercel production URL) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | *optional* — email alerts for new enquiries (e.g. Gmail: `smtp.gmail.com`, `465`, gmail address, an App Password) |

> If the build log says **DATABASE NOT CONNECTED**, the database is not linked to the project yet — connect it in Storage (Production + Preview) and click **Redeploy**.

4. **Deploy.** The build automatically creates the database tables and fills the starter content (services, portfolio, clients, machines) on the first deploy only — later deploys never overwrite admin changes.
5. Open `https://your-domain.com/admin`, log in, then **change the password** (Account & Password) and run **Website Health**.
6. After connecting the domain, update `NEXT_PUBLIC_SITE_URL` and redeploy. In Admin → Site Settings → Locations, set the exact map location (coordinates like `24.8380,67.1390` are most accurate).

## Local development

```bash
cp .env.example .env    # fill DATABASE_URL etc.
npm install
npx prisma migrate deploy && npm run db:seed
npm run dev             # http://localhost:3000
```

## Tech
Next.js 15 (App Router, server actions, ISR) · React 19 · TypeScript · Tailwind CSS 4 · Prisma 6 · PostgreSQL · jose (JWT sessions) · bcrypt · zod · nodemailer

Uploaded images and enquiry attachments are stored in the database, so no extra storage service is required.
