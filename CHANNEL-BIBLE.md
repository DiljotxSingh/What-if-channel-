# Channel Bible — "What If" series

Everything needed to make the next video look, sound and read like the first one.
Episode 1: **What If You Were the Last Person on Earth… Or Were You?** (7:19, Dec 2026).

---

## 1. Format

- Second-person **"What If" story**, 6–9 min, animated, narrator only.
- Ends with an **A/B choice**; the comment vote decides **Part 2**.
- Everything is original: our own characters, our own art style (built in code), our own scripts.

## 2. Voice (ElevenLabs)

| Setting | Value |
|---|---|
| Voice | **Christian – Warm Documentary Narrator** |
| voice_id | `KMLpM4tgKxYUlv81Ue0p` |
| Model | `eleven_v4` (supports performance tags) |
| Takes | 1 (`generations_count: 1`) |
| Cost | ≈ 1 credit per character, tags included (Ep 1 ≈ 8,000 credits) |

**Directing the read** (this is what made Ep 1 sound alive — see `script-directed.md`):
- Keep the script words untouched; only add tags in `[brackets]` where the mood **changes** (a tag lasts until the next one).
- Tags that worked: `[curious] [softly] [puzzled] [whispers] [nervous] [dramatically] [excited] [laughs] [chuckles] [sighs] [sarcastic] [mischievously] [ominously] [relieved] [disgusted] [determined] [warmly] [sad] [happy] [in awe] [gasps] [breathless] [crying] [serious] [pause] [slowly]`.
- CAPS for one key word ("ZERO", "FREE"); `...` for longer pauses.
- **Whisper the twist lines** (e.g. "But they weren't on Earth.") — they hit hardest.
- **5,000-character limit per request:** split the directed script in two at a scene break, generate both, join with a 0.9 s pause (ffmpeg concat).
- **Record ONCE, directed, no test** (creator's rule since Ep 2 — re-records waste credits). Write the tags carefully up front; Ep 2's single directed take (9,707 chars) needed no redo.

## 3. Characters (code-drawn SVG puppets)

### "You" — `src/demo/Kid.tsx`
- Big round head, messy dark-brown hair with spiky fringe, light-brown skin, small ears.
- **Mustard-yellow hoodie** (`#f2b33d`, shade `#d38f22`), hood strings, front pocket; **grey sweatpants** (`#6d7487`); white socks, no shoes.
- Thick dark outline `#22160f` on everything.
- Props: `pose` stand | walk | sit · `expr` neutral | surprised | curious | sad | happy | soft · `look`, `turn`, `headTilt`, `leftHand`/`rightHand` (kid-space points, shoulders at ±108,−392), `holding` (drawn between arms and hands). Auto-blinks and breathes.
- The narrator never names him; he is the viewer.

### Biscuit — `src/demo/Dog.tsx`
- Small scruffy caramel mutt (`#c7843f`), cream muzzle/chest, big dark eyes.
- **Left ear (viewer-right) stands up, right ear (viewer-left) flops** — keep this consistent.
- **Red collar, gold round tag "BISCUIT".**
- Props: `expr` neutral | sad | happy | excited | meh · `look` · `headTilt` · `earFlop` · `wag` (wags/sec) · `headDown` (eat/nudge) · `tagText/tagScale/tagSwing`.

### Supporting cast / props — `src/full/props.tsx`
Astronauts, doctor, lion, giraffe, alarm clock, phone, bed, TV, bus, cart, sports car (with driver slot), pizza, fridge, can shelf, gas pump, globe (day/night, city light), ISS, capsule, radio, boat, helicopter, star sky, skyline.

### Recurring humans — `src/characters/Person.tsx` (since Ep 2; same proportions/outline as "You")
`<Person who=… />` with the same pose/expr/look/turn/hands/holding props as Kid. Presets in `LOOKS`:
- **Rosa** (`rosa`) — 81, neighbour in 4B: grey bun, round glasses, lavender cardigan, skirt, wrinkles. Ham-radio operator, Morse teacher.
- **Mr. Patel** (`patel`) — neighbour: short black hair with grey streaks, moustache, green top.
- `barista` (ponytail, teal apron), `nurse` (teal scrubs), `traveller` (glasses, blue top), `girl` (pigtails, red, small).
- **Gerald** — Rosa's old radio (`<Gerald on signal />`), a character in his own right. `TeaCup` too.
- Ep 3: **Maya** (`maya` → `maya40` grey streak → `mayaOld` short grey hair, glasses) — best friend, bakes a lemon cake every birthday. **Elena** (`elena`, auburn bun, green dress) — ageless since 1921, florist. `doctor` / `doctorOld`, `bartender`.
- Ep 4: **the man in the grey coat** (`greyCoat`, grey fedora `hat` + long `coat`): had the power for 41 years, keeps his mind silent. **Grandpa** (`grandpa`, white hair, moustache, glasses, green cardigan): can't speak since a stroke. **Mom** (`mom`, brown bun, purple top). `crush` (side hair, green top). Person now supports `hat` and `coat` in a look.
- Biscuit can age: `<Dog grey={0..1} />` greys the muzzle (default 0 = his normal look).
Ep 2 props: `src/ep02/props2.tsx` (BigPhone, Spinner, ATM, CardMachine, Wallet, ShoeBox, DepartureBoard, Hatchback, SmartDoor, MarketShelf, Truck, SeabedCables, Anchor, CableShip, MorseKey, IndexCard, CatTeaCozy, AppTile…).
Ep 4 kit: `src/ep04/kit4.tsx` — `<Thought>` cloud bubbles (thoughts are ALWAYS clouds, never speech bubbles; tones kind/dog/sad/dark/red/gold), `Ripples`, `Chatter` (crowd thoughts), `Hud` (HOUR + THOUGHTS HEARD). Props: `src/ep04/props4.tsx` (WallClock, Digital, BusInside, CafeCounter, Desk, TestPaper, Lockers, Fedora, Lamp, Brain, Mall, Booth, FoodTruck, Door, Balloon, Banner…).
Ep 3 props: `src/ep03/props3.tsx` (LemonCake, Ramp, Vial, Jellyfish, Shark, OldPhoto, FlowerShop, Piano, AgeBadge, License, NewsTV, Van, Box, Envelope, Armchair, BarCounter, FinishBanner).

## 4. Visual style rules

- Flat 2D cartoon, thick dark outlines, warm lit rooms (radial `Glow`), soft vignette, saturated colours.
- **On-screen text** (`BigText` in `src/full/kit.tsx`): Inter Display 900, white or yellow `#ffd23f`, thick dark stroke + drop shadow, pops in with overshoot, slight rotation. 1–4 words per beat; red `#ff6b6b` for danger.
- One clear idea per shot; camera = slow push-ins and pans (`Stage s/cx/cy`).
- Scenes are cut on **words**: every animation keys off a cue (see §6).
- Fonts are local (Inter, Inter Display, JetBrains Mono) — no Google Fonts (blocked network).

### 4b. House style from Ep 9 on: "Style 3" (approved by the creator, Dec 2026)
Approved from test clip 2 (`src/style2/TestClip2.tsx`, `out/Style3-Test.mp4`). It replaces the plain look above for new episodes.
Style reference (pacing and editing only, not the story): `research/style-ref-ends-1920-billionaire.md`.
- **Characters keep their exact design** (Kid, Biscuit, Person looks). The new part is the finish: wrap every character and prop in `<Toon>`
  (`src/style2/fastkit.tsx`). It adds a halftone cel shadow on the side away from the light (bottom-right), a warm rim light on the top-left, and a hard drop shadow.
- **Muted printed palette:** wrap each shot in a `Muted` filter (saturate 0.78, contrast 1.07, sepia 0.12), then `<PrintFinish era dots≈0.26>`
  on top (warm paper, halftone shade, grain, vignette). Era tints: 2019 = warm, 2026 = cool blue-grey, memory = washed grey.
- **Text = `<Label>`** retro boxed signs (cream card, ink frame, coloured band, mono subtitle, hard shadow), not floating outlined text.
  Modes: stamp, drop (bounce), slide. Keep labels away from the HUD in the top-left.
- **HUD counter** (`<Hud rows>`) on screen all episode, top left; it changes on every beat (bump + sound).
- **Pace:** a new shot about every 3–4 s; never hold one picture longer than ~6 s.
- **Transitions:** `Whip`, `PaperTear`, `PageTurn`, `SplitWipe`, zoom-through a screen, plus long tracking pans; hard cuts on words.
- **Motion:** things drop in with squash-and-stretch (`drop()` / `<Drop>`) with a thud; background people walk in loops (`loopX`).
- Mount `<PrintDefs />` once per composition (filters and patterns).
- **Audio gotcha:** to start the voice mid-file use `<Audio trimBefore={frames}>`. A `<Sequence from={negative}>` silenced the whole render.

## 5. Script DNA

Full rules: **`script-rules.md`** (learned from @IfverseTales top videos, written in our own words). Short version:
1. Open mid-moment (no intro); 2–3 quick "proof" beats; title question at ~0:30–0:50.
   Since Ep 4: cold open on the climax (5–10 s) → "X YEARS EARLIER" card; a live on-screen counter (age, money, timer); Part 2s show the winning comment ("TOP COMMENT: …"). Shorts: cut every 1.5–2.5 s. See script-rules.md, "Hook lessons from a viral reel".
   **From Ep 6 on: every Short has its OWN 45–60 s script (a complete mini-story, not a cut-down of the episode).** See script-rules.md, "Shorts have their own script".
   **From Dec 29, 2026 (creator approved): Shorts run as "You Decide" SERIES of 5–7 parts on one premise** (format from @stickfields_,
   research/ig-stickfields-series-format.md). Part 1 = the strongest idea: a role + two eerie rules in the first 3 s, a missing person
   before you, numbered rules on screen, clock jumps, two people who contradict each other, a clue that flips trust, stakes peak, choice.
   Parts 2–N: the FIRST spoken line is always "Most of you said: <the winning option, in its on-screen words>." (creator rule, Dec 30, 2026; every sequel, every series), with the poll card on screen; each part = one consequence, one new reveal, one rule
   paying off, the same two people disagreeing, a choice where BOTH options cost something. Finale shows what the other choice would
   have done, closes every thread, ends on a quiet line + "THE END · FOLLOW FOR THE NEXT STORY". HUD label "PART 1 OF 7" + clock +
   countdown + a status line; name tags on first appearance; A red / B green buttons held 5–6 s; title card after. 80–100 s allowed,
   ~130–140 wpm with real pauses.
2. Rules of the world + one limit → escalation ladder (each rung = real fact + payoff) → the cost → heart (a lovable side character) → **main twist at 65–75 %** → payoff → **second hook at 90–95 %** → A/B vote + "Part 2".
3. Second person, present tense, mostly <10-word sentences, dry warm humour.
4. Every real fact gets checked against a source before recording (list them in the description).
5. Narrator words only in `script.md` — no headings, scene directions or emojis.

Ep 1 files: `script.md` (clean), `script-directed.md` (voice tags), `ideas.md` (9 more episode ideas with search demand; ★ = strongest).

## 6. Production pipeline (Ep 1 took one session)

```
1  Write script.md (follow script-rules.md), fact-check, ~150 wpm target
2  Write script-directed.md (same words + tags); verify words identical
3  ElevenLabs: ONE directed full read in 2 halves (no test take) → join → voiceover.mp3 (+ copy to public/)
4  whisperX:  .venv-whisperx/bin/python scripts/transcribe.py voiceover.mp3 --model small
5  Fix transcript: whispered lines are often MISSED — find them with
   `ffmpeg -af silencedetect` and insert them into voiceover.words.json; fix misheard words
6  Cues:      python3 scripts/make_cues.py --words <words.json> --cues <cues.txt> --out src/<ep>/cues.ts
             cues.txt: `name  phrase with |target word` per line; `a || b` = alternatives (earliest wins)
7  Build scenes in src/<episode>/ using kit.tsx, scene-kit.tsx (useScene, Sfx, Room, Outdoors…), props.tsx
8  QA: render one still per scene into contact sheets, fix, then full render:
   npx remotion render <bundle> <CompositionId> out/<name>.mp4 --codec=h264 --crf=20 \
     --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4
9  Thumbnail: ONE vidiq_generate_thumbnail call (22 credits), written with the §7 one-shot
   prompt. Its result already includes a score, so don't pay for a separate score.
   Keep it and download it to out/thumbnails/thumbN-<Name>-vidiq.png.
   NO refines, no "let's try" variants, no re-scores (see the §7 rule).
10 Title: vidiq_keyword_research + vidiq_generate_titles + vidiq_score_title (Ep 1: 99/100)
11 youtube-description.md: hook, A/B vote, chapters from cues (each ≥10 s), real-science list, tags (<500 chars)
12 Short: write its own script (script-rules.md, "Shorts have their own script"), record one directed take, build vertical scenes
```

Sound effects are synthesized: `scripts/make_sfx.py` → `public/sfx/*.wav` (remotion.media is blocked). Add new ones there.

## 7. Thumbnail formula (what scored best)

### RULE (from the creator, after Ep 4): DO NOT WASTE vidIQ CREDITS. THE FIRST THUMBNAIL MUST BE THE BEST.
Make one `vidiq_generate_thumbnail` call with the prompt below. Don't upload, score, refine or make variants afterwards.
Spend more only if the creator asks. Ep 4 wasted 115 credits learning this; the winner was the one prompt that followed this recipe (score 71).

**One-shot prompt recipe (fill every part):**
1. **Show the PREMISE, not a story moment.** A stranger must understand the video's "what if" in one second.
   Ep 4's "I HEARD THAT." (41–64) failed this rule; "24 HRS OF MIND READING" (71) passed it.
2. **Text: 3–5 words, big bold yellow with a thick black outline, across the top.** Name the power or situation plus a number or stake where possible
   ("24 HRS OF …", "8 BILLION → 1"). Add to the title; never repeat it word for word.
3. **Left: our Kid, big and shocked** (brown spiky hair, yellow hoodie, flat cartoon, thick black outlines),
   with the power shown on his body (Ep 4: hand cupped to a glowing ear with yellow sound waves).
4. **Right: the twist, shown.** 3–4 simple cartoon people, or one big concept image, carrying the juicy contrast
   (Ep 4: everyone smiling politely, but their thought clouds say GIVE IT BACK / I LIKE HER / SO BORING / LIAR).
5. **A vibrant saturated two-tone background** (red/orange behind the Kid, blue behind the right side) and **one red arrow**
   pointing at the key element.
6. Pass `title`, and `referenceImageIds` set to the Ep 4 winner (vidIQ imageId `ea152700-7e3f-4260-b211-ce17caf6f86b`, our Kid's look),
   and end the prompt with "The idea of <premise> must be clear in one second."

**Original notes (Ep 1 Remotion stills):**

- Huge shocked **face of our kid** on the left, filling ~40 % of the frame.
- One **big concept image** on the right (Ep 1: Earth full of people-dots fading to one, circled in red).
- **2–3 words max** in giant outlined text, white + yellow (Ep 1: "NOT ALONE?" — the creator's pick; "8 BILLION → 1" scored highest with vidIQ at 94).
- Tight crop, no empty space, strong contrast. Red circle/arrow on the mystery element.

## 7b. Music & mix rule (from the creator, after Ep 4: "worst BGM, overpowering the vocals")

**From Ep 9 on (creator heard crackle under the narration):** never ship Remotion's own audio render.
Render picture only (`--muted`), build the SFX stem in Python from the SoundFx list (`scripts/sfx_stem9.py`),
and mix voice + music + SFX with `scripts/mix_ep9.sh` (voice HPF 80 Hz + ~3:1 compression, music 20 dB under
with a smooth 3 dB duck and LP 8 kHz, SFX hits around the voice level or lower, two-pass loudnorm, no hard limiter).
Remotion's audio added high-frequency noise ~20 dB under the voice.
**The real crackle (found Dec 29, creator A/B):** re-encoding the joined ElevenLabs parts to MP3 (ffmpeg concat → libmp3lame)
made the voice crackle; the raw ElevenLabs parts were clean. NEVER re-encode the voice: join the parts as lossless WAV
(`public/ep09/voice-clean.wav`, 24-bit) and keep the exact part offsets so word timings don't move. Pacing/levels target: research/style-ref-audio.md.

**What went wrong in Ep 4 (measured):** voice −26 LUFS (far too quiet); music only ~5 dB under the voice,
and LOUDER than the voice in every pause; whole video −22 LUFS. The vidIQ AI tracks also sounded cheap and kiddy.

**1. The voice is the star. Mix numbers are a hard rule (check them with `ffmpeg -af ebur128` before the full render):**
- Normalise the voiceover to **−16 LUFS** before mixing.
- Music under speech sits **≥ 20 dB below the voice** (≈ −36 LUFS). In pauses it may rise to at most **−28 LUFS**, never near the voice.
- Final master **−14 LUFS integrated, true peak ≤ −1 dB**.
- If the voice is not clearly on top at laptop-speaker volume, turn the music down. When in doubt, quieter.

**2. Less music, not more.** No wall-to-wall bed. Under long narration use a very soft, simple pad or nothing.
Music does its work in pauses, scene changes and twists. Sound effects (`make_sfx.py`) carry much of the energy.

**3. Twists:** a riser in the 2–4 s before the reveal → 0.5–1 s of total silence → impact + sub drop on the reveal word.

**4. Source:** (Ep 5: free music sites are blocked from the cloud container, so the score is synthesised in Python by `scripts/make_music5.py`: dark pads, sub pulse, clock, felt piano, risers, side-chain ducked.) No more vidIQ AI music by default; it sounded cheap. **Ask the creator first** which source to use
(tracks they pick from the free YouTube Audio Library and drop into `public/music/`, or no music + SFX only).
Never generate music without the creator's OK. No playful, ukulele, glockenspiel or kids-show sounds, ever.

**5. Creator approval before the full render:** send a ~30 s audio preview (the opening plus one twist) of the final mix.
Render the full video only after the creator says the mix is good.

## 8. Environment notes (cloud container)

- Network hosts added for this project: huggingface.co (+ HF CDNs), download.pytorch.org, elevenlabsusercontent.com, mcp.vidiq.com.
- whisperX env lives in `.venv-whisperx` (Python 3.12) — not in git; recreate with `scripts/setup.sh`.
- Chromium for rendering: `/opt/pw-browsers/chromium_headless_shell`.
- Rendered videos (`out/*.mp4`) are not in git (too big); thumbnails are.

## 9. Episode log

| # | Title | Length | Voice credits | Thumbnail | Status |
|---|---|---|---|---|---|
| 1 | What If You Were the Last Person on Earth… Or Were You? | 7:19 | ≈ 8,800 | NOT ALONE? (creator's pick; vidIQ 83) — A/B backup: 8 BILLION → 1 (94) | Ready to upload — Part 2 vote: A (help astronauts) vs B (find the light) |
| 2 | What If the Internet Went Dark Around the World… On Purpose? | 9:16 | ≈ 9,700 | SWITCHED OFF? (backup: ONLY MY PHONE?) | Video rendered: out/WhatIf-Internet-Blackout.mp4 (src/ep02/, episodes/ep02-internet-blackout/). Part 2 vote: A (keep it off, with Rosa) vs B (answer the phone) |
| 3 | What If You Stopped Aging at 25… Forever? | 5:49 | ≈ 6,000 | SAME FACE? (out/thumbnails/thumb3-SameFace.png) | Video rendered: out/WhatIf-Stopped-Aging.mp4 (src/ep03/, episodes/ep03-stopped-aging/). Scheduled Sat Dec 5, 2026, 11 AM Pacific. Part 2 vote: A (tell the world) vs B (keep the secret, leave with Elena) |
| 4 | What If You Could Hear Everyone's Thoughts for 24 Hours? | 7:17 | ≈ 8,250 | 24 HRS OF MIND READING (out/thumbnails/thumb4-MindReading-vidiq.png, vidIQ 71) | UPLOADED. Video: out/WhatIf-Hear-Thoughts.mp4 (src/ep04/, episodes/ep04-hear-thoughts/), 7-part vidIQ score. Short: out/Short-Hear-Thoughts.mp4 (~50 s). Schedule Sat Dec 12, 2026, 11 AM Pacific. Part 2 vote: A (keep it, talk to Grandpa) vs B (give it back, find out what he meant) |
| 5 | What If You Could Rewind Time by 10 Seconds? | 6:46 | ≈ 3,700 | REWIND 10 SECONDS (out/thumbnails/thumb5-Rewind10-vidiq.png, vidIQ 84, one call) | Built (src/ep05/, episodes/ep05-rewind/). Opens with a real rewind → black + smash → the climax as the hook. Score synthesised for free (scripts/make_music5.py), ducked ≥20 dB under the voice. Mix approved by the creator. RENDERED: out/WhatIf-Rewind-Time.mp4 (6:46, −14.4 LUFS) and out/Short-Rewind-Time.mp4 (52 s, −14.5 LUFS). Part 2 vote: A (spend 688 rewinds to bring Nora's brother back) vs B (find who rewound) |
| 6 | What If You Didn't Sleep for 30 Days? | 6:01 | 973 words | thumb6 "720 HOURS AWAKE" (vidIQ 69, one call) | RENDERED at 60 fps, 2560×1440 (out/WhatIf-No-Sleep.mp4). Explainer, no A/B. Twists: notebook cold open, talking Biscuit, Leo was never there, Mom's camera shows microsleeps, Biscuit stayed up too. New since Ep 6: fps-independent time (src/full/time.ts useT), Kid `tired`, Dog `asleep`, score scripts/make_music6.py. Short #1 = decision series part 1 (src/ep06/ShortNoSleep.tsx, own voice, ends on a day-3 A/B: sleep 1 h vs stay awake before the math test) |
| 7 | What If You Got $1 Billion but Had to Spend It in 30 Days? (Shorts series) | — | — | Short thumb: thumb7-Billion-Short-vidiq.png | Short #1: out/Short-Billion-1-v2.mp4 (A party vs B rocket; B won). Short #2: out/Short-Billion-2.mp4 (70 s, −14.2 LUFS; src/ep07/ShortBillion2.tsx; trailer-style opening + Earshot suspense bed). Part 3 vote: A (give tickets away, class flies without you) vs B (cancel, refund, spend $880M in one day) |
| 8 | What If You Woke Up in 2019? (creator-written story) | out/WhatIf-Time-Travel.mp4 (6:22, 1920×1080 60 fps, −14.4 LUFS, TP −1.5) | src/ep08 (52 scenes; Kid age kid/adult + outfits; POV kit) | thumb8-TimeTravel-vidiq.png (one call, alien hints) | Score: scripts/make_music8.py; SFX: public/sfx/ep08 (Earshot). Short: creator writes it |
| 9 | What If You Woke Up in 1985 With Only Your Phone? | out/WhatIf-1985.mp4 (8:35, 1920×1080 60 fps, −14.0 LUFS, TP −1.9; rendered in 7 chunks via out/ep9parts/run.sh, ~4 h on 4 CPUs; audio re-mixed outside Remotion (scripts/sfx_stem9.py + scripts/mix_ep9.sh): Remotion's audio render crackled under the narration) | src/ep09 (56 scenes, first Style 3 episode; kit9 sets/props; 1985 Person looks) | thumb9-1985-vidiq.png (one call, score 91) | Score: scripts/make_music9.py; SFX: public/sfx (existing). Voice: Christian, 2 directed parts |

## 10. Channel branding

- **Name:** What If: You Decide · **Handle:** to be confirmed (first choice @YouDecideWhatIf was taken on YouTube).
- Alternatives considered: "Pick A or B" (taken). @YouDecideWhatIf turned out to be unavailable on YouTube; try @WhatIfYouDecide, @YouDecideWhatIfs, @WhatIfYouDecideTV, @WhatIfVote, @WhatIfYouChoose.
- **Channel description:** `channel-description.md` (paste into YouTube Studio → Customization → Basic info).
- **Profile picture:** `out/channel/Profile-Picture.png` (800×800) — the kid's shocked face + yellow "?" on a yellow sunburst.
- **Banner:** `out/channel/Banner.png` (2560×1440; `Banner-Guides.png` shows the 1546×423 all-device safe area) — day/night split, kid + Biscuit, title, A/B buttons, "YOU VOTE. THE STORY CHANGES."
- Source: `src/channel/Branding.tsx` (Remotion `<Still>`s in the "Channel" folder).
- **Creator's taste (Ep 1):** preferred "NOT ALONE?" — the kid + Biscuit together, night sky, a mystery in the sky. Lead with characters + mood; use the vidIQ score as a tiebreaker, not the decider.
