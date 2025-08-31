# 1. Builder stage
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./
COPY . .

RUN npm ci && npm cache clean --force
RUN npx prisma generate
RUN npm run build

# 2. Final stage
FROM node:20-alpine

WORKDIR /usr/src/app

# Create app user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

# Copy built application
COPY --from=builder --chown=nestjs:nodejs /usr/src/app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /usr/src/app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /usr/src/app/prisma ./prisma
COPY --from=builder --chown=nestjs:nodejs /usr/src/app/package.json ./package.json

# Switch to non-root user
USER nestjs

# Cloud Run uses PORT environment variable
EXPOSE $PORT

CMD ["node", "dist/main"] 