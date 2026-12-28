# Setting up the wait list in Brevo

Menu names are from Brevo's help pages of December 2026. If one is called something else, look for the nearest match.

## Set up

1. **Sender.** Settings → Senders, domains → Add a sender: name `Lulapon`, address `waitlist@lulapon.com`. Never `noreply@lulapon.com`: that one sends the app's sign-in codes. The domain is already confirmed.
2. **List.** Contacts → Lists → Create a list: `Wait list`.
3. **Device.** Contacts → Settings → Contact attributes → add `DEVICE`, type multiple choice, with `Android`, `Mac` and `iPhone or iPad`.
4. **Confirmation email.** Templates → Create template → Email: name `Wait list: confirm`, the sender from step 1, reply to `support@lulapon.com`, subject and preview from `confirmation-email.txt`. Under *Show advanced settings*, tag `optin`. Paste `confirmation-email.html` as the content. The button's link has to be Brevo's double opt-in link: compare `{{ doubleoptin }}` with the link in Brevo's own "Default Template Double opt-in confirmation". Save and activate.
5. **Form.** Marketing → Forms → Sign-up → Create sign-up form → Full page/embedded: name `Website wait list`.
   - Fields: the email address, and `DEVICE`, not required. Nothing else.
   - List: `Wait list`.
   - Settings: *Double confirmation email* with the template from step 4. Turn on *Confirmation page after clicking the validation link in the email* and give it `https://lulapon.com/confirmed`. Leave the final confirmation email off.
   - Share: HTML. The address in `action="https://….sibforms.com/serve/…"` and the names of the fields are what the website needs. This address is public, not a key.

If *Double confirmation email* can't be picked on the free plan, stop here. The page doesn't go online without it.

## Test, before the form goes online

With an address of your own that also has a Lulapon account:

1. Join on the local page. Write down what Brevo answers for a new address, a wrong one, and one that is already on the list, with and without JavaScript.
2. The email arrives from `waitlist@lulapon.com`. Before the tap the address is **not** on the list, after the tap it is, with the device.
3. Tap **unsubscribe** in the mail app (Brevo adds the button to every email), and then in an email to the list too.
4. Look at the blocked addresses under Transactional: which **reason** and which **sender** stand there?
5. Ask for a sign-in code in the app. It has to arrive.
6. Tap unsubscribe in the email with the code as well, and ask for another code. It has to arrive too.

The app's function `allow-emails` lifts a block only if *every* entry of the address has the reason `unsubscribedViaEmail` and comes from the codes' sender or from `waitlist@lulapon.com`. So the sender of the wait list can't be renamed without changing that function too.

If a code doesn't arrive, the form stays off.

## What Brevo answered (28 December 2026)

| Sent | Answer | Email |
|---|---|---|
| New address | 200, `{"success":true,"message":"Almost there! …"}` | after a few seconds, from `waitlist@lulapon.com` |
| Address Brevo refuses | 400, `{"success":false,"errors":{"EMAIL":"…"}}` | none |
| Already on the list | the same as for a new address | the same email again. The devices stay as they were, at least until the tap in it |
| Hidden spam field filled in, or not sent by a browser | 200, `{"success":true}` without a message | none |

- Without JavaScript the answers are the same, and the browser shows them as plain text.
- A tool like `curl` counts as "not a browser": give it a browser's name, or every test looks like a success.
- The "Simple HTML" on Brevo's Share page left out `DEVICE[]`. The form at the address itself has it.
- Before the tap in the email the address isn't in Brevo's contacts at all. After it, it is on `Wait list` with its devices.
- Brevo's log of sent emails can be minutes late: wait before you write "none".
- Openings and taps of the confirmation email are counted without the address.

## What "Unsubscribe" does (28 December 2026)

A tap on it in the **confirmation email**:

- The app's sign-in codes still come: Brevo blocks only the sender `waitlist@lulapon.com`.
- It does **not** take the person off `Wait list`. An email to the list still reaches them.
- If they join again, the page says "Check your inbox", but Brevo blocks the confirmation email.

A tap on it in an **email to the list** marks the person as unsubscribed in Brevo's contacts: no more emails to the list. The sign-in codes still come.

A tap on it in an **email with a sign-in code** blocks the codes' sender. The app lifts that by itself when it asks for the next code (tested with a real code), and lifts a block of `waitlist@lulapon.com` for the same address with it. It doesn't touch the unsubscribe from the list.

So **before every email to the list**: open Transactional → blocked contacts, and take everyone with the sender `waitlist@lulapon.com` off `Wait list`. Do it once a week as soon as many people have the app, because signing in clears that entry. When somebody writes that no confirmation email comes, look there too and unblock them.

## Tracking

Contacts → Settings → *Per-contact pixel tracking consent*: **Yes**, and *Track contacts whose consent is unknown*: **No**. The privacy page relies on it. Even so, Brevo keeps the date a person last opened an email to the list.
