# Creators.app — Login & Booking flows

Frontend assignment: the login and booking flows from the Figma design, built with
Next.js 16 (App Router, Cache Components), React 19 and CSS Modules.

## Try it

| Flow | How |
| --- | --- |
| Email sign-in (existing account) | `aanya@example.com` / `Password@123` |
| Email sign-up | Any new email, then a strong password |
| Phone sign-in | Any 10-digit number, code **123456** (no SMS provider; see `DEMO_OTP_CODE`) |
| Username taken | Try the username `creator` during profile setup |

After signing in: complete your profile, pick a website style, then open **Bookings**:

1. **Set up bookings**: set hours and prices, then save (copy hours, days off and the unsaved-changes guard are all there).
2. The **calls dashboard** opens: requests, upcoming calls, the next call card, the live-call notification, View details panel, Decline modal with refund toast and Undo, and Cancel all upcoming calls (⋯).

The calls dashboard runs on a fixed demo clock (Mon 5 Oct, 3:52 PM) so the call
reminders always show. Add `?at=HH:MM` to preview another time, e.g.
`/dashboard/bookings?at=16:02` for the "call has started" state.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

In development the phone code is printed in the terminal (or set `DEMO_OTP_CODE`).
Data is kept in `.data/db.json` (git-ignored); delete the folder to reset.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables) or in `.env.local` locally.

| Name | Required | Purpose |
| --- | --- | --- |
| `SESSION_SECRET` | In production | Signs the session and availability cookies. Any long random string. |
| `DEMO_OTP_CODE` | For the phone demo | Fixed one-time code, since no SMS provider is connected. |

## Deploy (Vercel)

Import the repository in Vercel (framework: Next.js, default settings), add the
two environment variables above, and deploy.

Sign-in and saved availability live in signed, httpOnly cookies, so they work across
serverless instances. Other demo data (accounts created by sign-up, profiles) is
kept in the instance's temp folder and resets when Vercel recycles it; a real
deployment would swap `src/server/db.ts` for a database.

## Structure

- `src/app`: routes (`(auth)`, `onboarding`, `dashboard`, `api`)
- `src/components`: UI by feature, each with a CSS Module
- `src/content`: all user-facing copy
- `src/styles/tokens.css`: design tokens taken from the Figma file
- `src/server`: auth, sessions and storage (server-only)
