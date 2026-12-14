# NexTrade – 30 s Meta ad, 9:16, 4 openers

**Product:** NexTrade, my trading-journal app (real product, real screen recordings).
**Format:** 1080×1920, 30 fps, H.264 + AAC, 30.0 s. One shared 24 s body and four 6 s openers, each with its own footage.
**Generation cost:** 0 credits. It reuses the 14 screen recordings and the motion-graphics promo I had already made.

## Openers (0–6 s)
| File | Hook | Footage |
|---|---|---|
| `NexTrade_9x16_H1_547.mp4` | "You logged 547 trades. Do you know what they're telling you?" | animated 547 counter |
| `NexTrade_9x16_H2_question.mp4` | "Most traders can't answer this: Which setup is losing you money?" | the question being typed into the AI coach |
| `NexTrade_9x16_H3_overload.mp4` | "Spreadsheets. Screenshots. Notes. Still no idea what's working?" | storm of app screens |
| `NexTrade_9x16_H4_ai_judge.mp4` | "I let AI judge my last trade. It didn't go easy on me." (UGC-style) | Vision AI reviewing a chart |

## Body (6–30 s)
Logo on the music drop at 6.0 s → equity curve → calendar → AI coach → "−22R" answer → Vision AI verdict → Keel psychology coach → end card with CTA.
The cuts follow the track's 120 BPM grid (one beat = 0.5 s). Every opener ends exactly on the drop.

## Workflow
I directed an AI agent (Claude) in plain English. It picked the shots from the recordings and wrote the crops, the word-by-word kinetic captions and the end card as code (Python + ffmpeg). It rendered all four versions from one timeline.
My part was the brief, the hooks, and QC on contact sheets after every render.

## QC (done on every version)
- 9:16 safe zone: all captions, the logo and the CTA sit between y 270 and 1250 px, inside 65–1015 px horizontally.
- Audio: −13 LUFS integrated, true peak −1.5 dBTP, with a fade-out on the end card.
- Caught and fixed before final:
  - promo text cut off at the frame edge (H1);
  - a near-empty first frame (H2: moved the in-point to the typing);
  - the promo's own caption competing with mine (H2: cropped it out);
  - a dark box behind the logo on the end card (alpha bug);
  - a 1 s near-empty logo shot (split it into icon hit + wordmark).
- The "Ollama offline" status bar in the coach recording stays out of frame.

## Known limits
- No voiceover: no credits for ElevenLabs, so the captions carry the message on top of the music.
- The trading figures shown come from my demo journal.
