# Dollar Matters Learning Platform

A free, student-led financial literacy platform. It is a plain static site (HTML, CSS and vanilla JavaScript) with no build step. Accounts and progress are stored in Supabase, so it works on GitHub Pages.

## What works

- Sign up, log in, log out, forgot password and reset password
- Lessons you can read, listen to (your browser's built-in voice) and rate
- Practice quizzes. Each lesson has 10 practice questions. Getting 7 of 10 right marks a lesson as mastered
- Progress, streaks, a "to review" list and a "pick up where you left off" lesson on the dashboard
- Settings: change your name, email and password, save reminder preferences, delete your account

## Pages

| File | Page |
| --- | --- |
| `/` | Log in and create account |
| `/forgot-password` | Ask for a reset link |
| `/reset-password` | Choose a new password (from the email link) |
| `/dashboard` | Home |
| `/learn` | Learn library (ten sections) |
| `/lesson?id=...` | A lesson |
| `/quiz?id=...` | Practice for a lesson |
| `/settings` | Settings |

Code lives in `assets/`: `lessons.js` (all course content), `app.js` (accounts and progress), `pages.js` (what each page does), `config.js` (your Supabase keys) and `styles.css`. The database setup is in `supabase/schema.sql`.

## Turn on real accounts

Until you do this the site runs in demo mode: accounts and progress are saved in the visitor's own browser only, and reset emails are not sent.

1. Create a free project at supabase.com.
2. In the project, open SQL Editor, paste all of `supabase/schema.sql`, and run it.
3. Open Project Settings, then API. Copy the Project URL and the `anon` public key into `assets/config.js`. The anon key is safe to publish. Row-level security makes sure each person can only read and change their own data.
4. Open Authentication, then URL Configuration. Set Site URL to your GitHub Pages address (for example `https://danny-user-rgb.github.io/dollar-matters-learning-platform/`) and add `.../reset-password` to Redirect URLs.
5. Optional: under Authentication, then Providers, then Email, turn off "Confirm email" if you want people to get in straight after signing up. Leave it on if you want them to confirm their address first.
6. Commit the change to `assets/config.js`. Done.

Supabase's built-in email sender is limited to a few messages an hour. Before you launch widely, connect your own SMTP provider under Authentication, then SMTP Settings.

## Publish with GitHub Pages

1. In the repo, open Settings, then Pages.
2. Under Build and deployment, choose Deploy from a branch, pick `main` and `/ (root)`, and save.
3. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

## Adding lessons

Every lesson is an entry in `assets/lessons.js`. Copy an existing one and change the text. A lesson with `soon: true` shows as "Coming soon" in the library. To show a reviewer on a lesson, add `reviewed: 'Name, credential'` to it. Without that field the byline says only that students wrote it.

## Before it goes public

- Sections 1 and 2 (nine lessons) have content. Sections 3 to 10 are marked "Coming soon".
- The lessons were drafted with AI help and have not been reviewed by a finance professional. Have someone check them before launch, then add their name with `reviewed`.
- Reminder switches save a preference only. No reminder or weekly emails are sent yet.
- In demo mode, passwords are hashed in the browser and are not secure. Use Supabase for anything real.

## Progress analysis (by category and weak spots)

Run the latest `supabase/schema.sql` once more. It adds the `answers` table, which stores every practice answer. Until then, the new Progress sections stay empty.

## Spanish

Settings has a Language button that switches the whole site, lessons included, between English and Spanish. The choice is saved per device in the browser (`dm_lang`). Spanish lessons live in `assets/lessons.es.js` and interface text in `assets/ui.es.js`; both only load when Spanish is on. When you add or change an English lesson, make the matching change in `assets/lessons.es.js` (same blocks, same quiz answer positions).
