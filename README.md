# SHIPPD at Bitcamp

Choose **Daily** for today's shared full hackathon, **Free play** for unlimited projects or **Sprint** for the scheduling puzzle. On phones, tap a desk to approach it or tap the aisle to move. Scroll within the dialogue area to see longer choices. The expand button appears on browsers that support fullscreen.

## Daily competition

The full daily challenge at `?daily` changes at midnight IST. The brief, sponsor, connection, review answer order and inspection rolls are shared. The first completed outcome on this browser counts, even a loss. Retries are labeled practice. Storage restrictions can limit tracking to this page session. The local score is for friendly comparisons and can be reset. Free play rankings stay separate.

Daily scores require a successful submission. Up to 60 points come from the fraction of the available shipping bonus earned, squared and rounded down after multiplying by 60. The maximum shipping bonuses are 30, 26 and 23. Earn 10 per correct review, 10 for at least 22 build points and 10 for a safe or successful pitch. The ordinary Bitcamp trophy uses the original score.

Pick one team partnership. Recruit testers for review bonuses or rehearse your pitch to lower inspection risk by five percentage points. Noor and Jules visit your desk in turn. During the sprint, the forecast assumes only required work remains.

See [mobile and daily design research](MOBILE_DAILY.md) for sources, product decisions and follow-up experiments.

An original pixel-art hackathon game. Start at 9 AM in the main hall. Pick a character, tap teams for advice and use your laptop to make decisions. Replay the walkthrough with How to play. Quick sprint opens the standalone scheduling puzzle and daily challenge.

Each day pairs one of 51 project briefs with a lunch event and a network. Choose another brief at check-in to explore the library. Hold WASD or arrows to walk, combine directions to move diagonally, press E to talk to the nearest desk and Escape to return. Tap any open spot to walk there around furniture, or tap a desk to interact directly.

Recruit one neighboring team for two extra points per successful future review. Build twice and solve the mentor challenge for each chosen feature. Each correct answer earns ten points. Round two adds two points for a strong first review or three for recovering from a mistake.

Three sponsor reps arrive at lunch. Helping earns five points and adds two to a successful second review. Prototyping instead gives four more on a successful review if you build that feature. If you skip it, its bluff risk is halved. A safe pitch earns six points. A bluff pays the displayed reward or costs 18 points if caught.

Submit by 6 PM to bank your day points alongside the shipping score. Reach 160 for a trophy or 190 for the grand prize. The overall leaderboard saves the top ten full-day scores across all projects and connections on this browser. Retry keeps your pitch and improves the existing entry only when you beat it. New hackathon starts a fresh day. The original day plan is in [BITCAMP.md](BITCAMP.md).

## At your laptop

Scroll inside the screen. The frame, keyboard and desk items stay in place. Each build allows one free break. Select the plate to rule out one answer in the next four-choice review, or the can to protect half the available points, rounded up. During submission the plate suggests a task and the can shows the time available before Submit. These hints cost no game minutes.

## Final sprint

Tap a task or use Tab and Enter or Space. Hover or focus to preview its interval. Blue tasks spend your time. Orange transfers start instantly and progress during hands-on work. Only one transfer can run at once. Wait skips to its end.

Deploy locks game extras. Upload locks captions. Leave four minutes for Submit. Finishing exactly at 6 PM counts. A win earns 100 points plus extras and one point per spare minute.

Choose a connection or the daily puzzle, which rotates at midnight in India. Restart resets the current run. Best scores stay in this browser when storage is available. Copy result shares the outcome without the route.

## Local development

Use Node.js 22.16 or later and npm. Run `npm ci`, then `npm run dev`. The core game works entirely in the browser.

- `npm test` checks reference routes, invalid moves and exhaustive score limits.
- `npm run build` creates the static game in `dist/`.
- `npm run preview` serves that build locally.
- `node tests/browser.mjs` checks the build in installed Google Chrome at desktop and phone sizes. Screenshots go in `.cache/`.
- `node tests/day.mjs` plays through Bitcamp on both layouts, including the tour, customization, mentors, safe and risky pitches, submission and replay.
- `node tests/mobile.mjs` plays a full daily and a practice attempt using touch input in portrait and landscape.

## Deployment

For shared standings, run `npm run build` followed by `npm start`. The included Node server hosts the game and the score API on 127.0.0.1 port 4175. Set HOST and PORT to suit your host and DB_PATH to a persistent SQLite file. Node 22 labels its SQLite module experimental. Use one server with a persistent volume. Keep the database outside dist.

Open Scores for daily and Monday-to-Sunday standings. After the first daily result, open Online standings and choose whether to post. The service recomputes the daily score from the submitted decisions and sprint moves. It saves the date, an anonymous browser identifier and points. The first accepted post per browser cookie per IST date counts. Clearing cookies creates a new identity. This is a friendly league without account verification or strong anti-cheat. Results from a previous date cannot be posted.

Each first-try daily win extends a shipping streak. Save a spoiler-free PNG under Result card. A friend challenge instead contains your sprint route in the URL so a second player can race it and watch a comparison after finishing. Localhost links work only on the host computer. Share links from a public deployment to play remotely.

Free play adds a last-minute dilemma after the pitch. A past decision can turn a four-point loss into an eight-point gain. Visit another desk to help a rival. Check Scores for the trophy cabinet and Outfit for unlocked stickers and hoodies.

### Static hosting

Publish the contents of `dist/` on a static host. For a Git-connected host, set the build command to `npm run build` and the output directory to `dist`. Relative URLs support subdirectories. No rewrite rules are needed.
