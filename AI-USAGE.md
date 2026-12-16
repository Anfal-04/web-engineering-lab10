# AI-USAGE.md

## Week 10 — Accounts and Login (Lab 10)

- **Tool used:** Claude (AI assistant).
- **What I used it for:** Setting up the Lab 10 files from the lab sheet (schema, password hashing, register, login, account page, logout, JWT demo), running the checks, and drafting the AUTH-NOTES.md answers.
- **What I did myself / must check:** I need to read each file and the notes and be able to explain them. I must run the steps in my own Lab 9 project and test with a fake password, never a real one.
- **What I checked:** Hashes differ for the same password; the database holds only a hash; cookie flags are httpOnly, secure and sameSite=Lax; an old cookie is rejected after logout; the forged and expired JWTs are rejected; `npm run build` passes.
- **Changes the AI made that are not in the lab sheet:** (1) `scripts/show-users.mts` now calls `client.close()` at the end, because PGlite otherwise keeps the script running and it never exits; (2) a small stand-in `messages` table and layout were used in place of my Lab 9 files.
- **Limits:** The AI's text may have mistakes. I confirm it against the lab sheet and my own test results.
