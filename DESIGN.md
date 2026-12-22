# SHIPPD — Visual and interaction design

## One strong image

The whole game looks like a video editor's timeline on warm paper. Two bold strips share one clock. The player should see the clever part instantly when a blue recording block stacks above an orange deployment block. Give the timeline the most visual weight.

Use SHIPPD in tight heavy uppercase with a tiny orange square after the D. The line beneath reads “One laptop. One connection. Submit by six.” Keep the header compact. No landing page, gradients, glass panels, illustrations, emoji, loading screen or fake desktop chrome.

## Layout

- Centre a 980px-wide workspace with 24px gutters on desktop and 14px on phones. Use a 1px ink divider between sections. Flat surfaces, 6px corners, no floating shadows.
- Header places the wordmark left and a labelled scenario selector plus Restart right. Below, put a large tabular clock left and “78 min left” right. A smaller line always shows the current deploy, upload and recording costs.
- Timeline ruler marks 4:42, 5:00, 5:30 and 6:00 at offsets 0, 18, 48 and 78. Give the deadline a red vertical line. Use two 46px-high rows labelled YOU and WI-FI. Place a black playhead at the current minute across both rows.
- Place each interval at start / 78 of the track with width (end − start) / 78. Clamp to the visible range. Active Wi-Fi has a solid completed part and hatched future part. Wait uses grey dots. Label short blocks with a small symbol or leave blank and give each an accessible full description. Below the timeline, show a live sentence like “Deploying · 6 min left. Your hands are free.”
- Below that, use two compact lists. “Must ship” holds C, D, R, U, T and W. “Extras” holds F, S, A and H. Use the full button names in SYSTEM_DESIGN.md. Each row shows name, duration and either preview finish time, points or a short lock reason. Keep order stable. Never cover the board with a popup during play.
- Footer has Wait for Wi-Fi with exact cost, plus a dominant Submit · 4 min button. Show remaining requirements beside it. On phones keep actions sticky, reserve bottom padding and respect safe areas. Stack lists below 640px. Keep the clock and timeline visible while scrolling if height allows.

## Type and colour

| Role | Value |
| --- | --- |
| Paper / ink | #F7F5EE / #171916 |
| Hands | #244DD8 with white text |
| Wi-Fi | #FF913D with ink text |
| Danger / success | #AD2820 / #176443 on paper |
| Secondary text / rule | #53564F / #D2D2C9 |

Use system sans, 16px body, 14px action labels and 12px minimum for metadata. Use ui-monospace with tabular numerals for time, scores and durations. Clock scales from 36px to 60px. Button targets are at least 44px tall. Maintain a visible 3px focus outline and logical tab order.

## Feedback that explains the rules

- Available tasks have an ink outline. Completed tasks show a check and end time. Locked tasks say why, such as “Needs core”. Frozen extras read “Cut from build” or “Video locked”. Use symbols and text alongside colour.
- Deploy says “Locks game extras”. Upload says “Locks captions”. Show these before commitment. Previews on hover or focus are faint outlines. A tap commits immediately. No interaction depends on hover.
- Animate the playhead and completed fills over 180ms. Update logic immediately. Keep focus stable and announce changes through one polite live region. Respect reduced motion. Sound is optional and off by default.
- From 10 minutes left, highlight the clock and say “Save 4 min to submit.” If the player has less than 4 minutes, say “Too late to submit” and offer Restart while retaining legal actions.
- End state keeps the timeline and replaces the task list with the outcome. Example win “Shipped at 5:50 PM” with “100 base + 0 extras + 10 spare = 110”. Example loss “Missed by 2 min” with “You recorded before starting the deploy. Try doing both together.” Use actual values. Show Retry first, then Next scenario and optional Copy result.
- Share example “SHIPPD · Campus Wi-Fi · 130 pts · 6:00 PM · Can you match it?” Never include the solution sequence.

## Final visual check

At phone width the ruler must stay legible, no page should scroll sideways and the sticky footer must never hide the final task. On a laptop the timeline, playable first moves and Submit should be visible together. A screenshot midway through a run should explain both lanes without narration.
