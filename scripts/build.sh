#!/bin/sh
# Production build (used by Vercel): generate client, apply DB migrations,
# add starter content on first deploy only, then build Next.js.
set -e

# Accept the variable names used by Neon / Vercel Postgres / Supabase integrations.
if [ -z "$DATABASE_URL" ]; then
  export DATABASE_URL="${POSTGRES_PRISMA_URL:-${POSTGRES_URL:-${STORAGE_URL:-$NEON_DATABASE_URL}}}"
fi
if [ -z "$DIRECT_URL" ]; then
  export DIRECT_URL="${DATABASE_URL_UNPOOLED:-${POSTGRES_URL_NON_POOLING:-${STORAGE_URL_UNPOOLED:-$DATABASE_URL}}}"
fi

if [ -z "$DATABASE_URL" ]; then
  echo ""
  echo "=================================================================="
  echo " DATABASE NOT CONNECTED"
  echo " No database URL was found (DATABASE_URL is empty)."
  echo " Fix: Vercel project -> Storage -> Create / Connect a Neon Postgres"
  echo " database (tick Production + Preview), or add DATABASE_URL in"
  echo " Settings -> Environment Variables. Then click Redeploy."
  echo "=================================================================="
  echo ""
  exit 1
fi

npx prisma generate
npx prisma migrate deploy
node prisma/seed.mjs
npx next build
