# lulapon.com

The landing page of Lulapon with its wait list. Plain HTML, CSS and a little JavaScript: no framework, no build step, nothing loaded from other sites. To see it, open `index.html`.

| File | What it is |
|---|---|
| `index.html` | The landing page |
| `privacy.html`, `imprint.html` | Online as `/privacy` and `/imprint` |
| `confirmed.html` | Where people land after tapping the link in the confirmation email |
| `test-answer.html` | Stands in for Brevo in test mode without JavaScript. Delete it when the form is turned on |
| `css/site.css`, `js/site.js` | Everything about look and behaviour |
| `fonts/` | Nunito (Latin letters, weights 700 to 900) with its licence |
| `brevo/` | The confirmation email and how to set up Brevo |
| `tools/check.py` | Finds what must not go online. Run it before every push |

## Rules

- **What people pick stays in their browser.** The problems, habits and flowers say something about a person's health. They live in variables in `js/site.js` until the page is closed: never send, store or log them, and never put them in an address or in Brevo. The content security policy at the top of each page lets the landing page talk to Brevo's form address only.
- No analytics, no outside fonts, scripts or pictures.
- No Brevo API key in this repository, ever. The form needs none.
- No private email address, in files or in commits. The public address is `support@lulapon.com`.

## Emails: 300 a day, shared

Brevo's free plan sends **300 emails a day for everything together**: the app's sign-in codes, the wait list's confirmation emails, and every email to the list. When they are used up, nobody can sign in to the app until the next day. So:

- Send an email to the list in small parts, and leave room for sign-in codes.
- Before the link goes somewhere big, think about how many people may join in one day.

The wait list has a sender of its own and never uses the one that sends sign-in codes. See `brevo/setup.md`.

## Turning the form on

The form is in **test mode** as long as its `action` isn't Brevo's address. A label says so, and nothing is sent. In test mode `wrong@…`, `offline@…` and `refused@…` show the three messages.

1. Set up and test Brevo as in `brevo/setup.md`.
2. In `index.html`, put Brevo's form address into `action` of both forms. Compare the field names (`EMAIL`, `DEVICE[]`, `email_address_check`, `locale`) with the code Brevo shows.
3. Check `meaningOf` in `js/site.js` against what Brevo really answers, above all for somebody who is already on the list: they get the same answer as everyone else.
4. Delete `test-answer.html`, and run `python3 tools/check.py`.

## Going online

GitHub Pages, from the root of the branch `main`, with the domain `lulapon.com`. The DNS stays at Namecheap, because its email forwarding needs it.
