#!/bin/sh
# Production build (used by Vercel): generate client, apply DB migrations,
# add starter content on first deploy only, then build Next.js.
set -e
if [ -z "$DIRECT_URL" ]; then
  export DIRECT_URL="${DATABASE_URL_UNPOOLED:-$DATABASE_URL}"
fi
npx prisma generate
npx prisma migrate deploy
node prisma/seed.mjs
npx next build
