# Mino Server

Backend API for **Mino**, a URL shortener built with Node.js, Express 5, MongoDB (Mongoose), Zod, and JWT auth.

Supports user accounts, guest or authenticated link creation, custom aliases, link expiry/pause controls, redirects with basic click analytics (daily count, device type, referrer), and interactive Swagger API docs.

## Tech Stack

- **Runtime:** Node.js (ESM)
- **Framework:** Express 5
- **Database:** MongoDB with Mongoose
- **Validation:** Zod
- **Auth:** JWT (access + refresh tokens in `httpOnly` cookies or `Authorization: Bearer` header) + bcrypt
- **Docs:** Swagger UI (`swagger-ui-express`, OpenAPI 3.0.3)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Update `.env` with your real values:
   ```env
   PORT=8000
   CORS_ORIGIN=http://localhost:5173
   MONGODB_URI=mongodb+srv://username:password@cluster.example.mongodb.net
   ACCESS_TOKEN_SECRET=your_access_token_secret_here
   ACCESS_TOKEN_EXPIRY=1d
   REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
   REFRESH_TOKEN_EXPIRY=10d
   BASE_URL=http://localhost:8000
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

Server runs on `http://localhost:8000` by default.

## API Documentation (Swagger)

Once the server is running:

- **Swagger UI:** `http://localhost:8000/api/v1/docs`
- **Raw OpenAPI JSON:** `http://localhost:8000/api/v1/docs.json`

## Main Routes

| Method | Route | Auth | What it does |
| --- | --- | --- | --- |
| `GET` | `/api/v1/health` | Public | Server health check |
| `POST` | `/api/v1/users/register` | Public | Create account |
| `POST` | `/api/v1/users/login` | Public | Login with email or username |
| `POST` | `/api/v1/users/refresh-token` | Public | Rotate access & refresh tokens |
| `POST` | `/api/v1/users/logout` | Required | Clear refresh token & cookies |
| `GET` | `/api/v1/users/current-user` | Required | Get logged-in user |
| `PATCH` | `/api/v1/users/change-password` | Required | Update password |
| `PATCH` | `/api/v1/users/update-profile` | Required | Update full name & email |
| `POST` | `/api/v1/links` | Optional | Shorten a URL (works for guests & users) |
| `GET` | `/api/v1/links` | Required | List your links (search, status, pagination) |
| `GET` | `/api/v1/links/:id` | Required | Get single link + analytics |
| `PATCH` | `/api/v1/links/:id` | Required | Edit destination, alias, title, pause, expiry |
| `DELETE` | `/api/v1/links/:id` | Required | Delete a link |
| `GET` | `/:shortCode` | Public | Record click & `302` redirect to original URL |

## System Design

<!-- TODO: Add your own system design flowchart / diagram below -->

_Add your system design flowchart here (for example, an image link like `![Flowchart](./docs/my-flowchart.png)` or a Mermaid diagram)._

---

## Project Walkthrough

If you want a file-by-file breakdown of how everything fits together (useful for onboarding or interviews), see [PROJECT_GUIDE.md](./PROJECT_GUIDE.md).
