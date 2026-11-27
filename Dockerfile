# Multi-stage build for Bill Bole (React + Vite)
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies cleanly
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build production bundle (works with zero .env or API keys)
COPY . .
RUN npm run build

# Serve static build via Nginx on port 3000
FROM nginx:alpine

# Remove default nginx config and add our port-3000 SPA config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/bill-bole.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
