# Creators app

A recreation of the login, onboarding and bookings flows from a Figma design: sign in or sign up
(email or phone), profile and website setup, then the calls and availability pages. Everything runs
in the browser against a mock API that stores its data in localStorage.

Live demo: https://creators-app-murex.vercel.app

## Run

```
npm ci
npm run dev        # dev server
npm run build      # type-check and production build
npm run check      # lint and type-check
```

## Demo rules

- Emails ending in `@existing.test` are existing accounts. Any password except `wrongpass` signs
  in; `wrongpass` shows the incorrect-password error. Any other email starts sign-up.
- Passwords for new accounts need 8+ characters with a letter, a number and a symbol.
- Verification code `000000` is the wrong code; any other 6 digits pass.
- The usernames `taken` and `aanya` are taken.
- Profile photo: PNG or JPG under 5MB. A file whose name starts with `fail` simulates an upload
  failure.
- The demo clock is fixed at Mon 5 Oct 2026, 13:45 IST. The "Demo time" control in the bottom-right
  corner of the bookings pages moves it, so you can reach the incoming-call and call-started states.
- `/signout` signs out. `/reset` clears all demo data and signs out; it works from the URL without
  a confirmation.
- Adding `?shots` to the URL hides the demo time control.

## Notes on the design

- Pixel-matched at a 1440px desktop width. Tablet and mobile layouts are adapted, since the design
  only covers desktop.
- The Pricing tab is a placeholder because it is not designed. The small Pricing link on the
  Availability page is the only undesigned element there.
- The calls page matches the state each Figma frame shows.
- Some strings were added where Figma had none: the "Resend code" link, the wrong-file-type message
  and the Pricing placeholder text.
- Every screen was compared pixel by pixel with the Figma frames at 1440px: median mismatch 0.99%,
  41 of 45 frames under 3%. The rest differ because of variations inside the Figma file itself (for
  example, a placeholder page drawn behind the call notification).

## Project structure

```
src/api                 mock API (localStorage, latency, seed data)
src/components/ui       shared UI components
src/components/overlay  modals, sheets, popovers
src/features/auth       sign in and sign up
src/features/onboarding profile and website setup
src/features/bookings   calls and availability
```

## Tech stack

Vite, React 19, TypeScript, Tailwind CSS 4, React Router, TanStack Query.

Built with the help of an AI model.
