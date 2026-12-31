# Project decisions

- The app is one Expo screen (`expo/app/index.tsx`) that mounts only the current scene from `expo/components/gift/`; scene order and the rule for what may open live in `expo/lib/gift.ts`. Why: nothing ahead of the current scene can ever render early.
- Dates are UTC instants in `expo/lib/time.ts`, checked against Africa/Cairo in `expo/lib/gift.test.ts`. Why: every phone agrees regardless of its own time zone.
- Sound goes through `expo/lib/music.ts` only, started from the envelope tap. Why: no other path may start audio.
- The owner's words live in `expo/lib/content.ts` and are never edited in code. Why: exact wording is a requirement.
- No backend: everything is bundled in the app. Why: the gift must work without a server.
