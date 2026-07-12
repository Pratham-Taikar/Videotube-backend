# 🎥 VIDEOTUBE [ Backend API ]

A production-grade backend system built with Node.js, Express, and MongoDB that powers a YouTube-like platform.
This project demonstrates scalable backend architecture, secure authentication, media handling, and data-intensive features commonly used in real-world applications.

## 🚀 Key Highlights

- 🔐 Secure Authentication using JWT (Access + Refresh Tokens with HTTP-only cookies)

- 🎬 Video Platform Backend with uploads, likes, comments, views, and dashboards

- ☁️ Media Upload & Deletion via Multer + Cloudinary

- 📊 Aggregation-based Analytics for search, stats, and dashboards

- 🔁 Pagination & Optimized Queries for large datasets

- 🧱 Modular REST Architecture with 30+ endpoints across 9 resources

# Videotube Backend — Scalable Video Platform API

**A production-oriented Node.js backend powering a video-sharing platform.**

This repository demonstrates practical engineering: modular API design, secure JWT authentication (access + refresh tokens), media upload and processing with Cloudinary, production hardening (security headers, rate limiting, sanitization), Redis-ready caching helpers, and containerized deployment.

---

## Table of contents

- [Quick overview](#quick-overview)
- [Features](#features)
- [Architecture](#architecture)
- [Getting started (local)](#getting-started-local)
- [Docker / Production](#docker--production)
- [API reference & examples](#api-reference--examples)
- [Environment variables](#environment-variables)
- [Security, Monitoring & Scaling](#security-monitoring--scaling)
- [Production checklist](#production-checklist)
- [Contributing](#contributing)
- [License](#license)

---

## Quick overview

- Tech stack: Node.js, Express, MongoDB (Mongoose), JWT, Cloudinary, Multer, Redis (optional), Docker
- Purpose: backend APIs for users, videos, comments, likes, playlists, subscriptions, tweets, and dashboard analytics
- Deployment-ready: Dockerfile, `docker-compose.yml`, health checks, and production middleware

---

## Features

- Authentication: registration, login, access/refresh token cycle, protected routes
- Media handling: Multer-based upload, Cloudinary integration for upload/delete and CDN-ready URLs
- Content management: CRUD for videos, tweets, comments, playlists; like/unlike toggles; subscription management
- Analytics: aggregation endpoints for channel dashboard and watch history
- Operational: centralized error handling, request validation (`zod`), input sanitization, rate limiting, security headers (`helmet`)
- Caching: Redis helper utilities included (`src/utils/redis.js`) for caching heavy reads
- Observability: health-check endpoint (`GET /api/v1/healthcheck`)

---

## Architecture

Project layout (key folders):

- `src/controllers` — request handlers
- `src/routes` — Express routers and route-level middleware
- `src/models` — Mongoose schemas and document methods
- `src/middlewares` — auth, validation, file upload, error handling
- `src/utils` — Cloudinary, Redis helpers, API response wrapper, etc.

Mermaid diagram:

```mermaid
flowchart LR
  Client -->|HTTPS| API[Express API]
  API --> Controllers
  Controllers --> Models[(MongoDB via Mongoose)]
  Controllers --> Cloudinary[Cloudinary]
  Controllers --> Redis[Redis Cache]
  API -->|Healthcheck| Health[Health Endpoint]
```

---

## Getting started (local)

Prerequisites:

- Node.js 18+ and npm
- MongoDB (local) or MongoDB Atlas
- (Optional) Redis for caching

1. Install dependencies

```bash
npm install
```

2. Create environment file

```bash
copy .env.example .env
# open .env and fill in values
```

3. Start in development

```bash
npm run dev
```

4. Run with Docker Compose (recommended)

```bash
docker compose up --build
```

API base URL: `http://localhost:5000` (or configured `PORT`)

---

## Docker / Production

This repo includes a `Dockerfile` and `docker-compose.yml` that spin up the app alongside MongoDB and Redis for a production-like environment.

Quick commands:

```bash
# build and run locally
docker compose up --build

# stop
docker compose down
```

The `Dockerfile` contains a `HEALTHCHECK` that probes `/api/v1/healthcheck` for container health.

---

## API reference & examples

This section lists the most-used authentication and user endpoints with example `curl` calls. For a full route list, review `src/routes`.

Authentication:

- POST `/api/v1/users/register` — register a new user (multipart/form-data for avatar and coverImage)

Example (curl):

```bash
curl -X POST "http://localhost:5000/api/v1/users/register" \
  -F "fullName=Jane Doe" \
  -F "email=jane@example.com" \
  -F "username=janedoe" \
  -F "password=supersecret" \
  -F "avatar=@/path/to/avatar.jpg"
```

- POST `/api/v1/users/login` — login with `email` or `username` + `password` (returns cookies and access token)

```bash
curl -X POST "http://localhost:5000/api/v1/users/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"supersecret"}' \
  -c cookiejar.txt
```

- POST `/api/v1/users/refreshToken` — refresh access token using refresh token cookie or body

```bash
curl -X POST "http://localhost:5000/api/v1/users/refreshToken" \
  -b cookiejar.txt -c cookiejar.txt
```

Protected endpoint example (get current user):

```bash
curl -X GET "http://localhost:5000/api/v1/users/getCurrentUser" \
  -b cookiejar.txt
```

---

## Full API Reference

Base path: `/api/v1`

Notes:

- `GET /healthcheck` is public.
- `POST /users/register` and `POST /users/login` are public.
- Most other routes require authentication via `accessToken` cookie or `Authorization: Bearer <token>`.

### Health

- `GET /healthcheck`

### Users

- `POST /users/register`
- `POST /users/login`
- `POST /users/logout`
- `POST /users/refreshToken`
- `POST /users/changeCurrentPassword`
- `GET /users/getCurrentUser`
- `PATCH /users/updateAccountDetails`
- `PATCH /users/updateAvatarImage`
- `PATCH /users/changeCoverImage`
- `GET /users/channel/:username`
- `GET /users/getWatchHistory`

### Videos

- `GET /videos`
- `POST /videos`
- `GET /videos/:videoId`
- `PATCH /videos/:videoId`
- `PATCH /videos/thumbnail/:videoId`
- `PATCH /videos/toggle/publish/:videoId`
- `DELETE /videos/:videoId`

### Playlists

- `POST /playlists`
- `GET /playlists/:playlistId`
- `PATCH /playlists/:playlistId`
- `DELETE /playlists/:playlistId`
- `GET /playlists/user/:userId`
- `PATCH /playlists/add/:videoId/:playlistId`
- `PATCH /playlists/remove/:videoId/:playlistId`

### Comments

- `GET /comments/:videoId`
- `POST /comments/:videoId`
- `PATCH /comments/c/:commentId`
- `DELETE /comments/c/:commentId`

### Likes

- `GET /likes/videos`
- `POST /likes/toggle/v/:videoId`
- `POST /likes/toggle/c/:commentId`
- `POST /likes/toggle/t/:tweetId`

### Subscriptions

- `GET /subscriptions/c/:channelId`
- `POST /subscriptions/c/:channelId`
- `GET /subscriptions/u/:subscriberId`

### Tweets

- `POST /tweets/createTweet`
- `GET /tweets/user/:userId`
- `PATCH /tweets/:tweetId`
- `DELETE /tweets/:tweetId`

### Dashboard

- `GET /dashboard/stats`
- `GET /dashboard/videos`

Notes:

- Many endpoints accept JSON; protected endpoints require the `accessToken` cookie or `Authorization: Bearer <token>` header.
- For file uploads, use `multipart/form-data` with `avatar`, `coverImage`, or video fields depending on the route.

---

## Environment variables

Provide these in `.env` (see `.env.example`):

- `PORT` — server port
- `MONGODB_URI` — MongoDB connection URI (include trailing slash if required by code)
- `DB_NAME` — database name
- `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET` — cryptographic secrets
- `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_EXPIRY` — e.g., `1d`, `7d`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `REDIS_URL` — optional Redis connection
- `CORS_ORIGIN` — frontend origin

---

## Security, Monitoring & Scaling

- Security: use `helmet`, `express-rate-limit`, `express-mongo-sanitize`, `zod` validation, and HTTP-only secure cookies for JWTs
- Monitoring: add structured logging (Pino/Winston), and application metrics (Prometheus + Grafana) in production
- Scaling: use MongoDB Atlas, a managed Redis cluster, and a CDN for media; scale stateless API using horizontal replicas behind a load balancer

---

## Production checklist

1. Replace example secrets with strong values in environment manager
2. Deploy MongoDB Atlas and Redis (managed services)
3. Configure HTTPS, domain, and reverse proxy
4. Set up CI/CD to run tests and deploy (GitHub Actions suggested)
5. Add centralized logging and error alerts

---

## Contributing

This repository is a portfolio learning artifact. If you extend it:

- Open an issue describing the planned change
- Add tests that cover new behavior
- Follow existing folder conventions and coding style

---

## License

Provided by the author for portfolio/demo purposes. Add a license file if you want to make it open-source.

---

If you'd like, I can now:

- Produce a concise (2-line) ATS-optimized resume bullet for this project
- Create a one-page demo checklist with curl/Postman snippets and interview talking points

Choose one and I'll generate it next.
### Dashboard Endpoints (Controller: `dashboard.controllers.js`)

- `GET /api/v1/dashboard/stats`: Get channel statistics.
- `GET /api/v1/dashboard/videos`: Get all videos uploaded by the channel.

### Healthcheck Endpoint (Controller: `healthcheck.controllers.js`)

- `GET /api/v1/healthcheck`: Check the health of the application.

---

## 🧪 Testing

Use tools like Postman or Thunder Client to test the API endpoints. Ensure you include the required headers and body parameters as specified in the API documentation.

---
