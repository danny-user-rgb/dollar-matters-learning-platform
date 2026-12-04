# Dollar Matters Learning Platform

A free, student-led financial literacy platform. This repo is a plain static site: no build step, no dependencies.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Log in and create account |
| `forgot-password.html` | Reset password |
| `dashboard.html` | Home |
| `learn.html` | Learn library (ten sections) |
| `lesson.html` | Lesson: The 50/30/20 starting point |
| `quiz.html` | Practice |
| `settings.html` | Settings |

Shared styles live in `assets/styles.css`.

## Publish with GitHub Pages

1. Push these files to the root of a GitHub repo.
2. In the repo, open Settings, then Pages.
3. Under Build and deployment, choose Deploy from a branch, pick `main` and `/ (root)`, and save.
4. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

## Before it goes public

- Replace the `[REVIEWER NAME AND CREDENTIAL]` placeholder on `lesson.html`.
- Swap the "DM" circle for the real logo.
- Log in, create account, settings and reset password are visual only. They do not talk to a server yet.
- `lesson.html` is the only lesson written so far. Every lesson row in the library links to it for now.
