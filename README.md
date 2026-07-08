# SweepDreams 🧹

**Free email reminders before Chicago street sweeping, so you never come home to a $60 ticket.**

Live at [sweepdreams.org](https://sweepdreams.org).

## Why this exists

SweepDreams started with me waking up in the morning to a $60 sweeping ticket lying in wait for me on my windshield. I was working late the night before and never stopped to notice the orange flyer hanging on the tree at the end of my block. With a promise to myself that I'd never give another involuntary $60 donation to the city, I found the motivation to build SweepDreams. 

This project is inspired by https://www.wethesweeple.com/. This is a different take on sweeping notifications with an equally open source codebase and a much lower cost run rate. 

## What it does

- Search your address and it finds your street-sweeping zone (ward + section)
  via point-in-polygon lookup against the City's zone geometry.
- Double opt-in email signup (confirm link before anything is stored as active).
- A reminder email around 9:00 AM Chicago time, 1 to 3 days before each sweep
  (you pick the lead time).
- Passwordless manage/unsubscribe links, signed with stateless tokens.

```
Address -> geocoder -> point-in-polygon (zones.geojson) -> ward/section
        -> double opt-in email -> daily cron emails 1-3 days before each sweep
```

Built entirely on free tiers: **Flask** on Vercel (serverless), **Supabase**
(Postgres), **Resend** (email), and **GitHub Actions** cron for the daily send
([`reminders.yml`](.github/workflows/reminders.yml)) and seasonal schedule
refresh ([`refresh-data.yml`](.github/workflows/refresh-data.yml)). Spam
protection: Cloudflare Turnstile, a honeypot field, and rate limiting.

## Data sources (City of Chicago open data)

- Schedule: [`u5ai-3efk`](https://data.cityofchicago.org/d/u5ai-3efk) (ward, section, month, day list).
- Zone polygons: [`2r7q-emq3`](https://data.cityofchicago.org/d/2r7q-emq3) (geometry per ward/section).

## Run it locally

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
CAPTCHA, and the app runs even if Supabase/Resend aren't configured (address
search works; subscribing needs Supabase + Resend).

Tests and lint: `pytest`, `ruff check .`, `black --check .` (also run in CI).

## Infra Deployment

1. **Supabase**: create a free project and run
   [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. Row Level
   Security is enabled with no public policies, so only the server's
   service-role key can touch subscriber data.
2. **Vercel**: import the repo (the `@vercel/python` runtime serves
   [`api/index.py`](api/index.py)) and set the environment variables listed in
   [`.env.example`](.env.example).
3. **Resend**: verify your sending domain.
4. **GitHub Actions**: add the same values as repo secrets so the reminder and
   refresh workflows can run, then load the schedule once with
   `python scripts/ingest_schedule.py --year 2026`.

## Security & privacy

- No secrets in the repo; everything comes from environment variables.
- Subscriber emails live only in Supabase and are masked in logs.
- Unsubscribing deletes the row outright; unconfirmed signups are purged after
  30 days.
- Zone changes to an existing subscription only apply after the emailed
  confirmation link is clicked, so a stranger can't redirect someone else's
  reminders.

## License

MIT. See [LICENSE](LICENSE).
