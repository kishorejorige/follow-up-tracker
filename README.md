# Follow-up Tracker

A small API and web page for tracking lead follow-ups, so no enquiry gets forgotten.

## Features

- Add follow-ups with a lead email and due date
- Due and overdue items show in red
- API protected by a key
- Automated API tests

**Tech:** TypeScript, Express 5, MongoDB, Mongoose 9

## Setup

1. Run `npm install`
2. Copy `.env.example` to `.env` and set PORT, MONGODB_URI and API_KEY
3. Run `npm run build` and `npm start`
4. Open http://localhost:4000 (or your PORT) and enter the API key

## API

Send the key in the `x-api-key` header.

| Method | Route | Action |
|---|---|---|
| GET | /api/tasks?completed=false | List pending |
| POST | /api/tasks | Create (title required) |
| PUT | /api/tasks/:id | Update |
| DELETE | /api/tasks/:id | Delete |

## Tests

With the server running, run `npm test`. Use a test database, not real data.

## Limitations

One shared key and no user accounts. Use HTTPS if hosted online.
