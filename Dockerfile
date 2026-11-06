# -- STAGE 1: Build sajta --
FROM node:24-alpine AS builder

WORKDIR /app

# Kopiramo package fajlove i instaliramo SVE zavisnosti (da bismo mogli da bildamo)
COPY package*.json ./
RUN npm ci

# Kopiramo sav izvorni kod
COPY . .

# Pokrećemo proveru tipova i Vite build
RUN npm run build

# -- STAGE 2: Produkcijski server --
FROM node:24-alpine

WORKDIR /app

ENV NODE_ENV=production

# Server nema npm zavisnosti, treba mu samo Node.
# package.json ide zbog "type": "module" (server.js koristi import).
COPY package.json ./
COPY server.js ./

# Izbildan sajt iz prvog koraka
COPY --from=builder /app/dist ./dist

EXPOSE 3000

# Aplikacija radi kao neprivilegovani korisnik "node". Ništa se ne upisuje na disk,
# pa fajlovi mogu ostati vlasništvo root-a i samo čitljivi.
USER node

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

CMD ["node", "server.js"]
