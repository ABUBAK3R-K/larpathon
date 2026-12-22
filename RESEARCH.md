# SHIPPD — Design research and demo notes

## Brief and decisions

The supplied one-page LARPATHON brief asks for a current personal problem, the feeling of facing it and the actual method used to handle it. The game uses the event itself as the problem. The 78-minute simulation is fictional. The real deadline is 6 PM IST on 22 December 2026. Verify the first-person copy matches your experience before publishing.

| Real pressure | What the player sees | What a better run does |
| --- | --- | --- |
| One more feature sounds harmless | Extra points sit beside a real minute cost | Freeze the build when the remaining work needs that time |
| A deploy looks like dead time | Empty space in YOU above a busy Wi-Fi lane | Record locally during deployment |
| Two transfers compete | Upload stays locked while deployment runs | Time recording and captions to finish near the handoff |
| All links are ready but the form is unfinished | Submit still costs four minutes | Write copy during upload and leave a buffer |

## Relevant games

- [Mini Metro, Dinosaur Polo Club](https://dinopoloclub.com/games/mini-metro/) challenges players to allocate limited resources as a transport network changes. SHIPPD uses a different representation. Every empty stretch of the two-track schedule makes unused capacity visible. Keep the diagram readable enough to diagnose a mistake after a run.
- [Into the Breach, Subset Games](https://subsetgames.com/itb.html) reveals enemy intentions before the player commits a turn. Apply the principle of visible consequences by showing durations, freezes and projected finish times. A miss should leave a move the player wants to change.

These are design references only. Use original text, visual language, rules and assets. The replay idea is a hypothesis. The route checks establish solvability, not retention.

## What the timing check found

A small exhaustive search tried legal task orders, including waiting for the active transfer. Each completed submission earned the base score, bonus points and remaining time. The highest scores were 130, 126 and 123 in the scenario order in SYSTEM_DESIGN.md. The best Campus route uses captions while deployment finishes. Slow upload rewards a bigger feature before deploying. Build queue rewards filling the long deploy with recording and writing. Keep the durations fixed unless you rerun the checks.

Ask a friend to play once without guidance. Can they tell when Wi-Fi is free? After a loss, can they identify a change and retry in one tap? If the first answer is no, improve the status sentence. If the second is no, improve the result explanation before adding more content.

## Devpost copy · two sentences

When I build for a hackathon, I keep squeezing in one more feature until I barely have time to record, upload and submit. In SHIPPD, I have to decide when to freeze the build, record while it deploys and use the upload time to finish my submission before 6 PM.

## 90-second demo plan

The announcement allows 60–90 seconds and the PDF specifies 90. Aim for 90 seconds including the final frame. Use Campus Wi-Fi throughout. Capture the browser at a readable zoom with the cursor visible.

| Time | Screen and narration |
| --- | --- |
| 0–10s | Open on the clock. “I'm making a hackathon game about the part I always underestimate. The game works, but I still have to get it online and submit it.” |
| 10–23s | Click Finish core, Record demo, Deploy game. “I've already spent 38 minutes. I could have recorded while this was deploying.” Point to the empty Wi-Fi space. |
| 23–39s | Write Devpost copy, Wait, Upload demo, Test live link, Draw thumbnail, Wait, Submit. “Both links are ready at 5:58. The form takes four minutes.” Hold on the two-minute miss. |
| 39–55s | Retry. Finish core, Deploy game, Record demo. “This time I freeze the game early. Watch the two bars move together.” Show the six remaining deploy minutes. |
| 55–70s | Caption demo, Upload demo, Test live link, Write Devpost copy, Wait, Submit. “Those six minutes paid for captions. While the video uploads, I check the link and write the description.” |
| 70–82s | Show 5:50 PM, 120 points. “I shipped ten minutes early. Could I fit another feature in and still make six?” |
| 82–90s | Show another scenario's costs and the playable URL. “Try the slow connection and see what you'd cut.” |

## Submission check

- Public GitHub repository created after 11:45 AM IST on 22 December 2026. Include setup, controls and playable link in the README.
- Open the deployed game and video in a signed-out browser. Check both work without access requests.
- Paste the game URL, public repository URL, video and two sentences into Devpost. Submit by 6 PM IST and verify confirmation. The Discord showcase is optional.
