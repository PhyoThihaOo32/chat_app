# Chat App

A real-time-ready chat application built with React and Express. Users sign up,
browse contacts, and exchange text and image messages. Authentication uses JWTs
stored in `httpOnly` cookies, images are hosted on Cloudinary, and transactional
email is sent through Resend.

---

## Stack

**Frontend** — React 19, Vite, React Router 7, Zustand, Tailwind CSS 3 with
daisyUI, axios, lucide-react, react-hot-toast

**Backend** — Express 5, MongoDB with Mongoose, bcryptjs, jsonwebtoken,
validator, Cloudinary, Resend, Arcjet

---

## Project layout

```
chat_app/
├── backend/
│   └── src/
│       ├── controller/     # request handlers
│       ├── email/          # Resend client + HTML templates
│       ├── lib/            # db, env, jwt, cloudinary, arcjet clients
│       ├── middleware/     # protectRoute (auth), arcjetProtection
│       ├── models/         # Mongoose schemas
│       ├── routes/
│       └── server.js
├── frontend/
│   ├── public/             # static assets served from /
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── lib/            # axios instance
│       ├── pages/
│       └── store/          # zustand stores
└── package.json            # build + start scripts for deployment
```

---

## Running locally

You need Node 20+, a MongoDB database (Atlas is fine), and accounts for
Cloudinary, Resend, and Arcjet.

**1. Install**

```bash
npm install --prefix backend && npm install --prefix frontend
```

**2. Configure**

Create `backend/.env`:

```
PORT=3000
NODE_ENV=development
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=a-long-random-string
CLIENT_URL=http://localhost:5173

RESEND_API_KEY=
EMAIL_FROM=onboarding@resend.dev
EMAIL_FROM_NAME=Chat App

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

ARCJET_KEY=
ARCJET_ENV=development
```

This file is gitignored and must never be committed.

**3. Run both servers**

```bash
npm run dev --prefix backend     # Express on :3000
npm run dev --prefix frontend    # Vite on :5173
```

Open **http://localhost:5173** — not `:3000`. Vite serves the app and proxies
`/api/*` to Express, so both halves share one origin.

---

## How the frontend reaches the API

The axios instance uses a **relative** `baseURL` of `/api` in every environment:

| | Browser requests | Handled by |
|---|---|---|
| Development | `localhost:5173/api/...` | Vite proxy → `localhost:3000` |
| Production | `yourdomain.com/api/...` | Express (also serves the built SPA) |

Because requests are always same-origin, no CORS configuration is needed and the
`jwt` cookie is sent automatically. There is no API URL in the frontend source —
the only reference to `localhost:3000` is the proxy target in
`frontend/vite.config.js`, which never ships.

---

## API

All `/api/messages/*` routes require authentication. Rate limiting and bot
detection run via Arcjet.

### Auth

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/signup` | Create an account, set cookie, send welcome email |
| `POST` | `/api/auth/login` | Authenticate, set cookie |
| `POST` | `/api/auth/logout` | Clear the cookie |
| `GET` | `/api/auth/check` | Return the current user (protected) |
| `PUT` | `/api/auth/update-profile` | Upload a profile picture (protected) |

### Messages

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/messages/contacts` | Every user except yourself |
| `GET` | `/api/messages/chats` | Users you have exchanged messages with |
| `GET` | `/api/messages/:id` | Conversation with one user, oldest first |
| `POST` | `/api/messages/send/:id` | Send text and/or an image |

---

## Notes and gotchas

**Passwords** must be at least 8 characters with an uppercase letter, a
lowercase letter, a number, and a symbol. Emails are lowercased and trimmed
before storage and lookup, so addresses are case-insensitive.

**Images** are posted as base64 data URIs inside the JSON body. Because base64
inflates a file by about a third, `express.json` is configured with an `8mb`
limit — the default 100 kb rejects almost any photo. The server accepts PNG,
JPEG, and WEBP up to 5 MB and uploads them to Cloudinary using the
`message_images` upload preset, which must exist in your Cloudinary account.

**Arcjet blocks non-browser clients** by default, so `curl` and Postman receive
`403 Bot access denied` against `/api/*`. Set `detectBot` to `DRY_RUN` in
`backend/src/lib/arcjet.js` while testing from the command line.

**Real-time messaging is not implemented yet.** Messages load when a
conversation is opened and appear immediately when you send one, but incoming
messages need a refresh. Socket.io hookup points are marked with `TODO` in
`useChatStore.js` and `ChatContainer.jsx`, and `onlineUsers` in `useAuthStore.js`
is where presence will land.

---

## Deployment (Render)

The app deploys as a **single web service**. Express serves both the API and the
built React bundle, so there is one origin, no CORS, and no API URL to configure.

`render.yaml` in the repo root is a Blueprint — Render reads it instead of you
filling in the dashboard by hand.

**1. Create the service**

In Render, choose **New → Blueprint** and point it at this repository. It picks
up the build command, start command, and health check path automatically.

To do it manually instead, create a **Web Service** with:

```
Build command:  npm run build
Start command:  npm start
Health check:   /api/health
```

**2. Set the environment variables**

Render prompts for every variable marked `sync: false`. You need the same values
as `backend/.env`, with two differences:

- `NODE_ENV=production` — without it Express never serves `frontend/dist` and
  every page returns 404
- `CLIENT_URL` — your Render URL (e.g. `https://chat-app.onrender.com`), no
  trailing slash. This is the link in the welcome email.

Do **not** set `PORT`; Render injects it and `server.js` already reads it.

**3. Allow Render to reach MongoDB**

Atlas rejects connections from unknown IPs. Under **Network Access**, add
Render's outbound addresses, or `0.0.0.0/0` if you'd rather not manage a list.
Symptom if you skip this: the service starts, logs `Server listening`, then
fails ~30 seconds later with a connection error and restarts in a loop.

### Notes on the build

The root `build` script uses `cd` rather than `npm --prefix` deliberately —
running `npm install --prefix backend` from the repo root makes npm install the
root package *into* `backend`, adding a circular `"chat_app": "file:.."`
dependency on every build. The `--include=dev` flag on the frontend install is
also required, since hosts set `NODE_ENV=production`, which otherwise skips
devDependencies and leaves Vite missing at build time.

The health check points at `/api/health`, not `/`. Pointing it at the SPA ties
uptime to whether the frontend built — and a missing `dist/` returns a silent
404 with nothing in the logs, so the service gets killed for no visible reason.

### Free tier

Render's free plan spins the service down after ~15 minutes of inactivity, so
the first request after a quiet period takes around 30 seconds. Subsequent
requests are normal speed.
