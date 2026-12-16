# Lab 10 — Accounts and Login (Next.js + Drizzle + PGlite)

All six tasks of the Lab 10 statement, implemented and tested.

> **Note:** Lab 9's project was not attached, so this folder is a small stand-in (Next.js, `db/`, layout, CSS, and one placeholder `messages` table).
> To use in your real Lab 9 project, copy the Lab 10 files over it (list below) and run the migration there.

## Run it

```bash
npm install
mkdir -p data                    # database folder (git-ignored)
npx drizzle-kit migrate          # tables already generated in ./drizzle (Task 1)
npx tsx scripts/hash.mts         # Task 2 check
npm run dev                      # open http://localhost:3000/register
# stop the server (Ctrl+C) before running these two:
npx tsx scripts/show-users.mts   # Task 2 check: only a hash is saved
npx tsx scripts/jwt.mts          # Task 5
```

## Files by task

| Task | Files |
|---|---|
| 1 Tables | `db/schema.ts` (users, sessions), `db/client.ts`, `drizzle/0000_auth.sql` |
| 2 Hash + Register | `lib/password.ts`, `scripts/hash.mts`, `app/register/{actions.ts,page.tsx}`, `scripts/show-users.mts` |
| 3 Log in | `lib/session.ts`, `app/login/{actions.ts,page.tsx}`, `app/account/page.tsx` |
| 4 Cookies + Log out | `app/account/actions.ts`, logout button in `app/account/page.tsx`, menu links in `app/layout.tsx` |
| 5 Session vs JWT | `scripts/jwt.mts`, table in `AUTH-NOTES.md` |
| 6 OAuth + Passkeys | four answers in `AUTH-NOTES.md`, entry in `AI-USAGE.md` |

## Results (real runs, see `evidence/`)

| Check | Result |
|---|---|
| Migration applied | `migrations applied successfully` (`evidence/task1-migration.txt`) |
| Same password, two hashes | `Same text? false`; right password `true`; wrong password `false` (`task2-hash.txt`) |
| Saved password | `1 student@example.com f1d7b47d…:72b6fd0...` — salt:hash, not the password (`task2-show-users.txt`) |
| Register + duplicate email | Redirects to `/login`; duplicate shows "That email is already registered." |
| Same error for wrong password and unknown email | Both: "Email or password is incorrect." |
| `/account` while logged out | Redirects to `/login` |
| `/account` after login | "Signed in as Test Student (student@example.com)." |
| Cookie flags | httpOnly=true, secure=true, sameSite=Lax, path=/, ~24 h |
| `document.cookie` | `""` (session not visible to JavaScript) |
| Old cookie replayed after logout | Redirects to `/login` |
| JWT forged / expired | `rejected: bad signature` / `rejected: expired` (`task5-jwt.txt`) |
| `npm run build` | Passes (`build.txt`) |

Screenshots: `evidence/task2-*.png`, `task3-*.png`, `task4-*.png`. Full browser-test log: `evidence/e2e-results.txt`. The test script is `tests/e2e.js` (Playwright).

## Differences from the lab sheet

- `scripts/show-users.mts` ends with `await client.close();`. Without it the script prints correctly but never exits (PGlite keeps Node alive).
- Dev tools (Playwright) were only used to test; they are not needed to run the app.

## Commit and push (Task 6, step 2)

```bash
git add AUTH-NOTES.md AI-USAGE.md db lib app scripts drizzle
git commit -m "Lab 10: accounts, login, sessions, JWT demo"
git push
```
