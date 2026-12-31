# lulapon.com

The landing page of Lulapon with its wait list. Plain HTML, CSS and a little JavaScript: no framework, no build step, nothing loaded from other sites. To see it, open `index.html`.

| File | What it is |
|---|---|
| `index.html` | The landing page |
| `privacy.html` | Online as `/privacy`: the website, and the app under `#app` (`#delete` is the address Google Play asks for) |
| `terms.html` | Online as `/terms`: the app and its subscription |
| `confirmed.html` | Where people land after tapping the link in the confirmation email |
| `css/site.css`, `js/site.js` | Everything about look and behaviour |
| `img/email-egg.png` | The egg in the app's emails (sign-in codes and notices). Emails already sent load it from here: never move or delete it |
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

## The form

It has been on since 28 December 2026: both forms in `index.html` send to the form `Website wait list` in Brevo. That address is public, not a key. What Brevo answers, and what "unsubscribe" does, is in `brevo/setup.md`.

- To try the page without sending anything, change both `action`s to something else, such as `#`: **test mode**. A label says so, and `wrong@…`, `offline@…` and `refused@…` show the three messages. `tools/check.py` finds it if you forget to change it back.
- A new form in Brevo has a new address: put it into both `action`s and compare the field names (`EMAIL`, `DEVICE[]`, `email_address_check`, `locale`).
- The privacy page promises to delete addresses after **24 months**. Brevo doesn't do that by itself: the first ones are due in December 2028.

## Going online

GitHub Pages, from the root of the branch `main`, with the domain `lulapon.com`. The DNS stays at Namecheap, because its email forwarding needs it.
