# SweepDreams

Free reminders before Chicago street sweeping, so you never wake up to a $60 ticket.

Search your address, find your street-sweeping zone (ward + section), and get an
email ahead of each sweep — around 9:00 AM Chicago time, 1 to 3 days before,
whichever lead time you pick. Built entirely on free tiers and open Chicago data.

## How it works

```
Address -> geocoder -> point-in-polygon (zones.geojson) -> ward/section
        -> double opt-in email -> daily cron emails 1-3 days before each sweep
```

- **Web app**: Flask (Jinja templates), deployed serverless on Vercel.
- **Database**: Supabase (Postgres).
- **Email**: Resend (transactional).
- **Scheduler**: GitHub Actions cron (`scripts/send_reminders.py`).
- **Anti-spam**: double opt-in confirmation, Cloudflare Turnstile, a honeypot
  field, and rate limiting.

## Data sources (City of Chicago open data)

- Schedule: [`u5ai-3efk`](https://data.cityofchicago.org/d/u5ai-3efk) — ward, section, month, day list.
- Zone polygons: [`2r7q-emq3`](https://data.cityofchicago.org/d/2r7q-emq3) — geometry per ward/section (the map view `nk6s-cie5` is derived from it).

## Local development

Requires Python 3.11+.

```bash
python -m venv .venv
. .venv/Scripts/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt

cp .env.example .env            # then fill in values
python scripts/download_zones.py   # writes backend/data/zones.geojson

flask --app backend.app --debug run     # http://localhost:5000
```

Local dev works without external services: leave Turnstile blank to bypass the
CAPTCHA, and the app runs even if Supabase/Resend aren't configured (search
works; subscribing needs Supabase + Resend).

Use `--debug` locally so Flask restarts when Python files change. Templates and
static files are configured to reload without production caching outside Vercel.

### Tests, lint, format

```bash
pytest
ruff check .
black --check .
```

## Database setup (Supabase)

1. Create a free Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. Row Level
   Security is enabled with no public policies, so only the server (service-role
   key) can read/write subscriber data.
3. Load the schedule: `python scripts/ingest_schedule.py --year 2026`.

## Deployment (Vercel)

1. Import the repo into Vercel (the `@vercel/python` runtime serves
   [`api/index.py`](api/index.py) per [`vercel.json`](vercel.json)).
2. Set environment variables (see `.env.example`): `FLASK_SECRET_KEY`,
   `PUBLIC_BASE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `RESEND_API_KEY`,
   `EMAIL_FROM`, `EMAIL_SENDER_ADDRESS`, `TURNSTILE_SITE_KEY`,
   `TURNSTILE_SECRET` (optional: `RATELIMIT_STORAGE_URI` pointing at a shared
   Redis so per-IP rate limits hold across serverless instances).
3. Add a custom domain in Vercel and verify your sending domain in Resend.
4. Add the same secrets to **GitHub Actions** (Settings -> Secrets) so the
   reminder and refresh workflows can run.

## Scheduled jobs (GitHub Actions)

- [`reminders.yml`](.github/workflows/reminders.yml): daily, emails subscribers
  the evening before their sweep.
- [`refresh-data.yml`](.github/workflows/refresh-data.yml): re-ingests the City
  schedule (the City publishes a new dataset each season).

## Security & privacy

- No secrets in the repo. Everything is read from env vars; only `.env.example`
  (placeholders) is committed.
- Subscriber emails live only in Supabase, never in logs (emails are masked) or
  in the repo. Production runs with debug disabled.
- Passwordless: confirm/manage/unsubscribe use signed, stateless tokens
  (`itsdangerous`); there are no auth secrets to leak.
- Data minimization: unsubscribing deletes the subscription row outright, and
  signups that never confirm are purged after 30 days by the reminder job.
- Zone changes for an already-confirmed email are staged (never applied
  directly) and only take effect when the emailed confirmation link is clicked,
  so a stranger can't redirect someone else's reminders.

## License

MIT — see [LICENSE](LICENSE).
