# IUCEE Messenger Backend

This module is designed to be added to the existing Node.js/Express/MongoDB backend.

## New API

- `POST /api/messenger/signup`
- `POST /api/messenger/login`
- `GET /api/messenger/users?search=...`
- `GET /api/messenger/messages/:userId`
- `POST /api/messenger/messages/:userId`
- `GET /api/messenger/unread`

Protected routes use:

`Authorization: Bearer <token>`

## Encryption

Messages are encrypted with AES-256-GCM before they are stored in MongoDB.

Generate a key locally:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Add the output to `.env`:

`MESSAGE_ENCRYPTION_KEY=<generated-key>`

Do not commit this key to Git.

## Email

The existing Brevo configuration is reused. A new-message email contains only the sender name and a notification; it does not contain the private message.

## Important

This is a server-side encrypted messaging system, not end-to-end encryption. The server must decrypt a message to deliver it to an authorized participant. True end-to-end encryption would require client-side key management and a different architecture.
