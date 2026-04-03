# DUMA -- E-Commerce Alerting Backend

A backend service for an e-commerce platform that handles push notifications, abandoned cart recovery, and real-time inventory tracking.

Built as a learning project to practice internship-level backend engineering, system design, and DevOps.

## Features

### 1. Push Notification Service
- Send structured push notifications via Firebase Cloud Messaging (FCM)
- Supports flash sale alerts, restock alerts, and cart reminder notifications
- Delivery tracking with sent/failed/retried status logging

### 2. Cart Recovery Workflow
- Detects abandoned carts using scheduled cron jobs
- Sends escalating personalized reminders (up to 3 levels)
- Automatically stops reminders after checkout

### 3. Real-Time Inventory Tracking
- Stock update APIs with threshold-based alerting
- Low stock, out-of-stock, and restock event detection
- Flash sale simulation with automatic alert triggers
- User subscriptions for restock notifications

### 4. Containerized Deployment
- Dockerized backend with multi-stage build
- docker-compose for local development (app + PostgreSQL)
- Architecture maps to AWS ECR, EKS, and CloudWatch patterns

## Tech Stack

- **Runtime:** Node.js 20+
- **Framework:** Express
- **Language:** JavaScript (ESM)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Push Notifications:** Firebase Admin SDK
- **Scheduling:** node-cron
- **Logging:** Winston
- **Containerization:** Docker + docker-compose

## Getting Started

> Setup instructions will be added as each phase is implemented.

```bash
# Clone the repo
git clone https://github.com/prishitapatel09/DUMA.git
cd DUMA

# Install dependencies (coming in Phase 1)
npm install

# Start the server (coming in Phase 1)
npm run dev
```

## Project Structure

```
duma/
  prisma/
    schema.prisma
  src/
    index.js
    config/
    routes/
    controllers/
    services/
    jobs/
    middleware/
    utils/
    prisma.js
  .env.example
  Dockerfile
  docker-compose.yml
  package.json
```

## Implementation Phases

- [ ] Phase 1: Express server + folder setup
- [ ] Phase 2: Database + Prisma models
- [ ] Phase 3: FCM push notification service
- [ ] Phase 4: Cart recovery cron jobs
- [ ] Phase 5: Inventory tracking + stock alerts
- [ ] Phase 6: Logging + retries + error handling
- [ ] Phase 7: Dockerization
- [ ] Phase 8: AWS deployment documentation

## License

MIT
