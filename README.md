# ScamShield

A community tool to report and check scam phone numbers, UPI IDs, links and emails, so people can look something up before they trust it.

## Features
- Sign up and log in (JWT, bcrypt password hashing)
- Reports and stats are visible only after login, enforced on the server
- Report a scam, search reports, "Me too" confirmation
- Admin can verify or reject reports; status counts (verified, pending, rejected)
- Rate limiting on login and register (10 requests per 15 minutes)
- Input validation and error handling on the API

## Tech
MongoDB (Mongoose), Express.js, React (Vite), Node.js 22

## Architecture
```
React (client)  ->  /api  ->  Express routes + auth middleware  ->  Mongoose  ->  MongoDB Atlas
```
```
server/
  models/        User, Report
  routes/        auth, reports
  middleware/    JWT auth, admin check
  test/          unit and API tests
client/
  src/pages/     Auth, ReportForm, Reports
```

## Setup and run
Requires Node.js 20.6 or newer and a MongoDB database (a free Atlas cluster works).

Terminal 1, API (runs on http://localhost:5001):
```bash
cd server
npm install
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm run dev
```
Terminal 2, app:
```bash
cd client
npm install
npm run dev            # open http://localhost:5173
```
Make an admin: sign up, then run `npm run make-admin you@example.com` in `server` and log in again.

## Testing
- Run: `cd server && npm test` (5 tests: input helpers, `401` without a token, `404` for an unknown route)
- Manually tested: sign up, login, report, search, confirm, admin verify, rate limit, login-required access

## Screenshots
| Home | Report | Verified |
|---|---|---|
| ![Home](screenshots/home.png) | ![Report](screenshots/report.png) | ![Verified](screenshots/verified.png) |

## AI development experience
I used the **Code0 (CodeZero) VS Code extension** with a free OpenRouter model. Code0 was slow at times and needed the full file path before it could find a file, so I gave it exact paths in my prompts.

### Code0 tasks
**1. Security review of the auth middleware**
- **How it helped:** explained `server/middleware/auth.js` line by line and listed risks.
- **What I verified:** it wrongly claimed the admin check returns status `41`. I checked the code, which uses `403`. It also suggested checking token expiry, which was already set in `routes/auth.js`.
- **Outcome:** no change needed; I noted that the JWT secret must stay out of Git.

![1a](screenshots/code0/1a.png) ![1b](screenshots/code0/1b.png)

**2. Rate limiting on login and register**
- **How it helped:** added `express-rate-limit` (10 requests per 15 minutes) to `/login` and `/register` with a JSON error.
- **What I verified:** reviewed the diff, installed the package, and entered wrong passwords repeatedly until I got "Too many attempts". I also changed the import to the named export to remove a deprecation warning.
- **Outcome:** repeated login attempts are now blocked.

![2a](screenshots/code0/2a.png) ![2b](screenshots/code0/2b.png) ![2c](screenshots/code0/2c.png)

**3. API tests**
- **How it helped:** wrote `server/test/api.test.js` using `node:test` and `fetch`, with no database.
- **What I verified:** ran `npm test`; all 5 tests passed with 0 failures.
- **Outcome:** the `401` (no token) and `404` (unknown route) cases are covered.

![3a](screenshots/code0/3a.png) ![3b](screenshots/code0/3b.png)

## Known limitations
- No email verification
- Rate limiting covers only login and register
- Shows the latest 50 reports, with no pagination
- Users cannot edit or delete their reports
- Token stored in localStorage
- API tests do not cover database operations
- Reports are user-submitted and may be wrong