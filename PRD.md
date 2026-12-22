# SHIPPD — Can you make 6 PM?

A one-screen strategy game about the last 78 minutes of a hackathon. You have two things working for you, your hands and your Wi-Fi. Get a playable build and a demo online, check the link and submit before the clock turns red. How much polish can you sneak in?

## Why this is personal

I'm building a game for a hackathon that ends at six. Every extra feature I add eats into the time I need to record, upload and check my submission. The trick I want to practise is freezing a small working build early and using the time it takes to deploy.

The real build window starts at 1:42 PM IST. The game deliberately zooms in on a fictional final stretch starting at 4:42 PM. All durations are invented for play. The public repo is already created in the fiction. The player still needs to create a real one for LARPATHON.

## What the player does

1. Open directly on the board. See two empty tracks and “Finish the game and get both links online by 6 PM. Tap a task to spend time.” No account or tutorial wall.
2. Finish the core. Choose between adding a feature, starting deployment immediately or recording first. Starting a transfer takes no game minutes. Only one transfer fits on this connection.
3. Tap a hands-on task. Both tracks fill over the same minutes. A ghost preview shows the cost before commitment on hover or focus. Touch users see the duration and finish time on every available action.
4. Starting deployment freezes the build. Starting upload freezes the video. Optional tasks visibly cross out when cut. Keep the temptation visible even when a choice would make winning impossible.
5. Submit manually. Finish by 6:00 inclusive to win. On a miss, show exactly which work was left or how late the final action ran. Let the player retry immediately.

A run should take 30–90 seconds in real life. Thinking is free. This is a scheduling puzzle with a visible clock, no reflex test.

## Why replay?

- First goal is to ship. Next goal is to squeeze in a better game, a clearer video or stronger cover art. Time left breaks close scores.
- Three named connections change the best order. Show their costs upfront. Start on Campus Wi-Fi. Let players pick any scenario from the start.
- After a run, show both tracks and one useful observation from the actual run. A thin marker shows the previous attempt's finish on retry. Keep a personal best per scenario.
- After the base game works, add a daily challenge using today's IST date to choose one of the three puzzles. Everyone gets the same puzzle. Allow unlimited retries and copy a spoiler-free result. No streak penalties or fake leaderboard.

## Scope and acceptance

| Priority | Ship when |
| --- | --- |
| P0 | Campus Wi-Fi plays end to end, with two tracks, all tasks, freeze rules, explicit submit, wait, win, loss, retry and scoring. Works with taps and keyboard. |
| P1 | All three configurations pass the reference routes. Results show the run history, personal best and a useful reason. Mobile and desktop both fit. |
| P2 | Daily selector, copy result, previous finish marker and understated sound toggle if time remains. |

No login, backend, actual uploads, live GitHub integration, AI calls, multiplayer, 3D, drag requirement or external art. Never ask for credentials. The player is simulating a submission.

## Real build schedule · 22 December 2026 · IST

| Time | Deliverable |
| --- | --- |
| 1:42–2:00 | Create a fresh public GitHub repo, start the app and deploy a skeleton. Open Devpost and prepare the entry. |
| 2:00–2:50 | Implement the pure game engine and reference tests. Wire a plain playable Campus run. |
| 2:50–3:35 | Build the timeline, action board, outcome screen and responsive styles. Redeploy. |
| 3:35–4:05 | Add the other scenarios, personal bests and retry comparison. |
| 4:05–4:30 | Test on phone and desktop. Add P2 only if stable. |
| 4:30–4:50 | Freeze features, deploy final build and check the public URL in a private window. |
| 4:50–5:20 | Record the 90-second demo and start uploading immediately. |
| 5:20–5:40 | Check video access, repo visibility and playable link. Submit the two sentences and links on Devpost. |
| 5:40–6:00 | Verify submission confirmation. Keep the remaining time for upload or access issues. |

If starting later, compress setup and cut P2 first. Protect the recording and submission window. See RESEARCH.md for the script and copy.
