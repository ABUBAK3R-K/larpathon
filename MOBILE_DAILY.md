# SHIPPD on phones · Design and research

## What to ship first

Make the main mode a shared daily hackathon. Keep an unlimited sandbox for experimenting. A player should be able to tell a friend “I got the same broken bus route as you, but I spent lunch on a prototype.” That conversation is more interesting than comparing raw scores from different challenges.

- [Josh Wardle’s interview with The Guardian](https://www.theguardian.com/games/2022/jan/04/wordle-why-inventor-of-the-fiendishly-addictive-online-game-doesnt-want-your-money) describes the one-a-day constraint. Give each IST date a common brief, incident, network, question order and inspection rolls. Save the first completed outcome, including a miss. Let later attempts be practice.
- [MobileSyrup’s account of Krillion](https://mobilesyrup.com/2026/11/30/trivia-game-krillion-dive-deep-rare-answers/) describes a short daily sequence where the quality of answers matters. In SHIPPD, show performance across reviews, pitch and shipping in one shareable line. Avoid claiming a choice is rare until there is a real population to compare it to.
- [W3C target size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced) sets 44 by 44 CSS pixels as the enhanced target. Use a single tap on a destination, a large alternative for tiny desks and a quick route back to the laptop. Test one-handed on both sides. A persistent joystick would take space away from the choices.
- [MDN’s Fullscreen API guide](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API) explains availability and the need for user activation. Fill the visible viewport by default. Offer native fullscreen only from a deliberate tap on supported browsers. Keep readable HTML buttons in a dialogue area anchored to the room. Canvas text would make scaling and keyboard access harder.
- [web.dev’s responsiveness guide](https://web.dev/articles/optimize-inp/) recommends an Interaction to Next Paint of at most 200 ms at the 75th percentile. Treat this as a field target. Browser emulation alone cannot verify it. Profile a real midrange Android device and an iPhone before making performance claims.

## A more competitive finale

Keep the current three practice puzzles and published routes intact. Teach the goal in three steps. Finish the core. Get both links online while doing hands-on tasks. Reserve four minutes to submit. Show the earliest possible finish for required work given the actual state. Leave mistakes playable.

For the daily, score how much of the available bonus above the 100-point shipping floor the player earned, using the ceiling for that connection. A player who simply ships gets credit for the win. Top scores require managing overlap and extras. Separate earned points from luck by grading a safe pitch consistently and using the same inspection roll per claim for everyone. Compare the first completed daily separately from unlimited retries.

## Experiments for a future playtest

1. **Peer exchanges.** One crew offers to test the demo if you explain a bug. Another shares a build tip in exchange for a mock pitch. Let one commitment change a later line from Noor. Avoid rewarding repeated taps.
2. **Rival ghosts.** After the result, overlay the player’s best timeline for that puzzle. Let friends compare idle minutes via a shared card. Keep solutions hidden until both are done.
3. **Weekly showcase.** Collect a postcard for each shipped project. A missed day leaves an empty slot and never erases existing cards.
4. **Fair public competition.** A local score is editable. Public rankings would require a server that issues the challenge, validates the move log and records first attempts. Never present a local list as global. Add choice frequencies only when enough real attempts exist.

## Acceptance checks

Test portrait at 320, 360 and 390 CSS pixels, a short landscape phone and desktop. Check one-handed desk selection, the soft keyboard, notches, browser bar collapse, large text, reduced motion and blocked storage. Observe whether a new player can reach a neighbor, explain the transfer overlap, and submit unaided. Measure first-run completion, time to first action and confusion about locked tasks before adding more systems.
