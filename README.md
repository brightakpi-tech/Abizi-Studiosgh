# ABIZI STUDIOS website

Static site + Netlify Functions + Netlify Forms. Deploy: GitHub → Netlify.

## Deploy
1. Create a GitHub repo, upload everything in this folder (keep the structure), commit to `main`.
2. Netlify → Add new site → Import from Git → pick the repo. Settings are read from `netlify.toml` (publish `public`, functions `netlify/functions`). Click Deploy.
3. Netlify → Site configuration → Environment variables, add `PRIVATE_PIN` = `Z184` (and `PRIVATE_SECRET` = any long random text). Redeploy. (If unset, PIN defaults to Z184.)
4. Netlify → Forms → Form notifications: add your email for the `booking` and `contact` forms. Booking requests and messages also appear in the Netlify Forms dashboard.
5. Replace `YOUR-SITE.netlify.app` in `public/admin/config.yml` and the `repo` line with your GitHub `username/repo`.

## Private photos (PIN Z184)
Files in `private-images/` are NOT in the public folder. They are only served by `netlify/functions/private.js` after the correct PIN. To add one, put a JPG (under ~1.5 MB) in `private-images/` and push to GitHub.
Note: a PIN is shared access, so give it only to the right clients. Change it any time with the `PRIVATE_PIN` variable.

## Admin panel (`/admin`)
Decap CMS edits `public/data/*.json` and uploads to `public/img/photos`, saving through GitHub. Setup: GitHub → Settings → Developer settings → OAuth Apps → New (Homepage = your site URL, Callback = `https://api.netlify.com/auth/done`); Netlify → Site configuration → Access & security → OAuth → Install provider → GitHub, paste Client ID/Secret. Then open `/admin` and log in with GitHub.
Tip: resize photos to ~1800px wide (under 1 MB) before uploading.

## Update by hand
- Social links, email, address, map, hours, banners: `public/data/settings.json`
- Photos/categories/keywords: `public/data/photos.json`
- Testimonials (mark `"placeholder": true` for samples): `public/data/testimonials.json`
- Team photos: `public/data/team.json`

## Booking
Requests arrive via Netlify Forms and are never auto-confirmed. Approve, reject or reschedule by replying to the client by WhatsApp/phone/email.

## WhatsApp
All buttons use click-to-chat links to +233570185207 with a pre-filled, encoded message. This does not send automatic replies. For real auto-replies, set up a greeting message in the free WhatsApp Business app (Settings → Business tools → Greeting message).

## Packages page (`/packages/`)
Password-protected price list. Default password `Z326Abizi` (not case-sensitive). Change it with the Netlify variable `PACKAGES_PASSWORD`.
Prices live in `netlify/functions/packages-data.json` (never in the public folder). Edit prices there and push to GitHub.
