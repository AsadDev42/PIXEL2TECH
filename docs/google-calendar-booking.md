# Native strategy call booking

The booking modal is owned by the website. No Calendly embed or runtime remains.
Bookings go to the sales@pixel2tech.com calendar unless the team picks Usama's (see below). Calls are 30 minutes, with two hours'
notice and a 30-day horizon. Hours use Asia/Karachi: Monday–Friday 09:00–18:00,
Saturday 10:00–16:00; Sunday closed. Slot labels use the visitor's local timezone.

## Connect the owner account

1. In Google Cloud, enable the Google Calendar API. Configure an OAuth consent
   app for Pixel2Tech. Use an Internal app if this Workspace permits it, otherwise
   an appropriate published External app. External apps left in Testing issue
   short-lived refresh tokens and are unsuitable for permanent production use.
2. Create a Desktop OAuth client and download its JSON locally. Do not commit it,
   paste its contents in chat, or put credentials in any VITE variable.
3. Run `node scripts/connect-google-calendar.mjs C:/path/to/client.json` from the
   repository. Open the displayed official Google URL, sign in as
   sales@pixel2tech.com and review/approve the Calendar permissions yourself.
   The local callback verifies the owner and Google Meet support before saving
   credentials in ignored `.env.local` and `.env.google.local` files.
4. Production env vars are set on the production VM, not through the Prisma CLI. Ask the
   maintainer to copy only the four variables below from `.env.google.local` into
   `/etc/pixel2tech/web.env` on the VM and restart the web service. Never commit the file or
   paste its contents in chat.
5. Test real availability and one owner-approved booking. Verify the owner's
   event, visitor invitation and Google Meet link before announcing activation.

Required server variables: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET,
GOOGLE_REFRESH_TOKEN and GOOGLE_CALENDAR_ID. The setup script refuses other
calendar owners. Revoke the app from the owner's Google account to disconnect.

## Usama's calendar

usama.farooq@pixel2tech.com can host calls too. The team chooses, not the visitor's form:

- Normal site visits book on sales.
- A link with `?with=usama` on any page, for example `https://pixel2tech.com/?with=usama`,
  books on Usama's calendar. The choice is remembered for that browser tab. `?with=sales`
  switches back.
- `BOOKING_DEFAULT_HOST=usama` in `web.env` makes Usama the default for visits without a link.

Only the chosen calendar is checked for free time. Until `GOOGLE_USAMA_REFRESH_TOKEN` is set,
every booking goes to sales, including `?with=usama` ones.

To connect it, run the setup script with the **same OAuth client** as sales (the client ID must
match production's `GOOGLE_CLIENT_ID`):

```
node scripts/connect-google-calendar.mjs /path/to/client.json usama
```

Sign in as usama.farooq@pixel2tech.com and approve access. Ask the maintainer to add only the
`GOOGLE_USAMA_REFRESH_TOKEN` line from `.env.google.local` to `/etc/pixel2tech/web.env` and
restart the web service.

## Team reminders

Every new booking sets a popup and an email reminder 60 minutes before the call. Google stores
reminders per user, so they reach the calendar owner only: sales for sales calls, Usama for
Usama's. The guest gets no reminder from us; their own calendar settings apply. Events booked
before this change keep their old reminders.

## Failure and concurrency handling

Missing credentials show an email call-request option; no pretend slots or
confirmation. Calendar errors fail closed. POSTs validate inputs and apply a
honeypot, minimum fill duration and best-effort per-process IP rate limits.
For sustained public abuse, configure a shared rate limiter or CAPTCHA at the edge.

Availability is rechecked immediately before booking. Deterministic event IDs
prevent simultaneous website bookings of the same slot across instances. Retrying
the same booking ID returns the existing event. Canceled events are restored with
an If-Match precondition, so two restorations cannot overwrite one another.
Google or a human calendar owner can still create an overlapping external event
between availability checking and insertion; Calendar does not provide a
transaction spanning free/busy and event creation.

Google sends attendee invitations (`sendUpdates=all`), and conference generation
uses `conferenceDataVersion=1`. A confirmed event with conferencing still pending
is described honestly; no Meet URL is fabricated. Notes and email remain in the
owner's Calendar event, not analytics. Errors exposed to visitors omit credentials
and upstream event details.

## Connection verified: 24 October 2026

The sales@pixel2tech.com owner authorized the internal Pixel2Tech Bookings app.
Google credentials were imported into production as server environment variables
(at the time through the Prisma CLI; production now reads them from the VM). A real owner-only test created a 30-minute event
and a successful Google Meet conference; the temporary event was then removed.
No credential values are stored in this document or committed source files.
