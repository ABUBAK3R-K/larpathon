# SHIPPD — Implementation contract

Use a static page with semantic HTML, CSS and vanilla JavaScript ES modules. Use Vite vanilla for local serving and production build, Node's built-in test runner for logic. No runtime dependencies. If an equivalent frontend exists, keep it. Relative asset paths, no routes. Publish the built dist folder to a static host.

## Files and data flow

- index.html contains the accessible shell. src/style.css handles layout, state and track transitions.
- src/game.js exports scenarios, newGame, available, step, preview and score. No DOM, timers or storage. tests/game.test.js imports this module.
- src/main.js owns a single state, delegates button clicks, calls step and renders both tracks from history. src/storage.js wraps optional localStorage and clipboard access.
- Flow is input → validate → compute immutable next state → render → persist completed result once. Use the same rules for preview and commit. The clock advances only by actions.

## Time and tasks

All values are whole minutes since 16:42. Deadline is 78. Display local fictional times using 1002 + elapsed minutes, independent of device timezone. Each task runs once. Codes are internal.

| Code | Button | Minutes | Requires | Bonus |
| --- | --- | ---: | --- | ---: |
| C | Finish core | 26 | Always | 0 |
| D | Deploy game | d on Wi-Fi | C | 0 |
| R | Record demo | r | C | 0 |
| U | Upload demo | u on Wi-Fi | R | 0 |
| T | Test live link | 6 | D finished | 0 |
| W | Write Devpost copy | 10 | Always | 0 |
| F | Add sound cues | 6 | C, D unstarted | 9 |
| S | Build replay view | 10 | C, D unstarted | 15 |
| A | Caption demo | 6 | R, U unstarted | 10 |
| H | Draw thumbnail | 8 | Always | 11 |
| B | Submit | 4 | C, D, R, U, T, W finished | 0 |

F and S may both be selected before D. For this puzzle, recording shows the core loop and stays valid after optional improvements. H is the Devpost cover. W is independent of links. T uses your hands and can overlap U. D and U occupy only Wi-Fi and cannot overlap each other. All other tasks use only hands. No hidden prerequisites.

| Scenario | d | u | r | Best score | One optimal route |
| --- | ---: | ---: | ---: | ---: | --- |
| Campus Wi-Fi | 18 | 20 | 12 | 130 | C F D R A U T W H B |
| Slow upload | 12 | 26 | 12 | 126 | C S D R U T W H Wait B |
| Build queue | 24 | 14 | 16 | 123 | C D R W A U T H B |

## Reducer rules

State holds scenarioId, elapsed, history of {code,lane,start,end}, and status playing/won/lost. An event exists when started and is complete when end ≤ elapsed. Derive all locks from history. At most one Wi-Fi event has end > elapsed.

1. Reject invalid, duplicated or post-game actions without mutation. A transfer starts only on free Wi-Fi. Append its future interval and leave elapsed unchanged. D immediately cuts unfinished F and S. U cuts unfinished A.
2. For hands, append the interval and advance elapsed to its end. Wi-Fi progresses automatically, including when its end falls inside a hands task. No automatic second transfer. Wait is enabled only with an active transfer and advances hands to its exact end, logging the idle interval. Never busy-wait.
3. If B just ended at or before 78, win. Otherwise lose if B ended late or elapsed ≥ 78. Else continue, even with a poor plan. At minute 74 with all requirements finished, B is legal and wins. Show danger styling for projected overruns but allow them. For loss, retain actual end and clip graphics at 78. A pending transfer may extend past the deadline.
4. On win award 100 + completed bonuses + (78 − elapsed). A miss earns no score and cannot replace a best. Report minutes late only for a late B. For other losses list the requirements unfinished at minute 78, including B. Show a context tip, e.g. if R finished before D started on Campus, suggest deploying before recording. If there was a Wait, report actual hands-idle minutes. Otherwise suggest dropping the longest optional task taken.
5. Restart clears history. Scenario changes restart the puzzle. Save best scores per scenario under shippd.v1, guarded against malformed JSON and blocked storage. Keep previous finish in session memory per scenario. Optional daily index is floor((Date.now() + 19800000) / 86400000) mod 3 in table order. Copy result only on user action, with selectable text fallback.

## Tests before release

- Run all optimal routes above. Expected elapsed values are 78, 78, 76. Wait on Slow upload costs 2. Keep these solutions out of the player UI.
- Campus baseline C D R Wait U T W Wait B finishes at 68 (5:50 PM), scores 110. The two waits cost 6 and 4. At elapsed 26, D starts without time advancing. After R, 6 transfer minutes remain.
- Campus C R D W Wait U T H Wait B ends at 80 (6:02 PM), losing by 2. U must be blocked until D ends. W and H must never be repeatable.
- Check T while D is active, F after D starts, A after U starts, early B and idle Wait all reject. Check exact deadline success, non-submit at 78 loss, restart and rapid double taps.
- Run automated tests and production build. Serve built assets and check 360×800 and 1366×768, keyboard navigation, refresh, blocked storage and no console errors.
