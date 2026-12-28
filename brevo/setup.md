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

Why step 6: the app's function `allow-emails` lifts a block only if *every* entry of the address has the reason `unsubscribedViaEmail` and comes from the codes' own sender. An entry of the wait list's sender would then stop it from lifting its own.

If a code doesn't arrive, the form stays off.
