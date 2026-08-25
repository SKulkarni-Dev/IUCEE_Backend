# IASF / IUCEE Backend — Messenger Deployment

## Start
npm install
npm start

## Required environment variables
Copy `.env.example` to `.env` on the server and fill in real values.

Required:
- PORT
- MONGO_URI
- EMAIL_USER
- EMAIL_PASS
- BREVO_API_KEY
- JWT_SECRET
- MESSAGE_ENCRYPTION_KEY

Optional:
- FRONTEND_ORIGIN

Do NOT commit `.env`.

## Messenger API
Mounted at:
`/api/messenger`

The frontend can use `/api/messenger` when both frontend and backend are served
under the same public origin/reverse proxy. For a separate backend domain, set
`window.MESSENGER_API_BASE` in the frontend and set `FRONTEND_ORIGIN` on the backend.

## Encryption
`MESSAGE_ENCRYPTION_KEY` must be a base64-encoded 32-byte key. Generate one with:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

## Production
Use HTTPS. Rotate any credentials that have ever been exposed. Never publish `.env`.
