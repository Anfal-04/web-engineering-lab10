# AUTH-NOTES.md — Lab 10: Accounts and Login

## Session or JWT?

| Question | Session | JWT |
|---|---|---|
| Where are the user details kept? | In the database (a `sessions` row linked to the user). The browser only keeps a random ticket in a cookie. | Inside the token itself (the payload). The browser keeps the whole token. |
| Is the database checked on every request? | Yes. The server looks up the ticket in the `sessions` table every time. | No. The server only checks the signature and the expiry time. |
| Can the server log a user out at once? | Yes. Delete the session row and the ticket stops working immediately. | Not easily. The token stays valid until it expires, unless you add an extra block list. |
| What can someone read from the ticket? | Nothing. It is just random letters; the details stay on the server. | Everything in the payload (for example `sub`, `role`, `exp`). It is only encoded, not hidden. |

**What `scripts/jwt.mts` showed:** the original token was accepted; the token with the role changed to `admin` was rejected (bad signature); the old token was rejected (expired).

## Sign in with Google and Passkeys

(a) **Does our app see your Google password?** No. You type the password only on Google's own page, and our app only receives a signed answer saying who you are.

(b) **What is the ID token for?** It is a signed proof from Google (OIDC) that tells our app who the user is, such as their name and email, so the app can log them in without knowing a password.

(c) **What does `state` protect against?** The app makes a random `state` value before sending you to Google and checks that the same value comes back, which stops an attacker from tricking your browser into finishing a login the attacker started (a CSRF attack).

(d) **Why is a passkey hard to steal with a fake website?** A passkey is tied to the real website's address, so the device will not use it on a fake site, and the secret key never leaves your device, so there is nothing to type or hand over.

## Notes from my own test (what I saw)

- Same password gave two different hashes, because each hash uses a new random salt.
- The saved password in the database looks like `salt:random-hex`, not the real password.
- The login error is the same for a wrong password and an unknown email, so nobody can find out which emails exist.
- The `session` cookie is `httpOnly`, `secure`, `sameSite=Lax`, and lasts one day. `document.cookie` showed an empty string, so JavaScript cannot read it.
- The database stores only the SHA-256 of the cookie value, so a stolen database does not give working cookies.
- After logout, the old cookie value sent to `/account` redirects to `/login`, because the row is gone from the database.
