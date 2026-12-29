# Audio reference: "Could You Become a Billionaire If You Woke Up in 1920?" (EsX3aJU-5hg)
Analysed Dec 2026 with vidIQ video_watch (25 credits) + transcript (5 credits). Approach only, not their music or sounds.

## Narrator
- Male, mid-30s, neutral American. Conversational, wry, warm storyteller, confident and smooth (not dramatic, not shouting).
- Speed: ~160 wpm intro, ~155 middle, ~150 end (slows slightly to the ending). Ep 9 runs ~166 wpm overall: aim 150–160.
- Pauses: micro-pauses before punchlines; 0.5–1 s silence before reveals and twists.
- Dry, close-mic, moderate compression, no room reverb. Voice is the loudest thing at all times.
- Jokes are understated ("your barber gets very quiet"); tags like [sighs] and [gasps] used once or twice in 15 min.

## Music
- Light acoustic/jazz ensemble (upright bass, light percussion, bouncy piano, plucked strings), ~110–120 BPM, whimsical.
- Runs almost continuously, varies per era; sits 18–22 dB under the voice; ducks only ~3 dB under speech.
- Swells in transition pauses; cuts out entirely for a punchline or dramatic beat, then comes back.
- Low-passed (~8 kHz) so the voice's top end stays clear.

## Sound effects
- 6–8 per minute (Ep 9 had ~14/min: too busy). Whooshes on transitions, cash register, pops, risers, thuds, paper/book flips,
  counting clicks, light street/beach ambience.
- ~15 dB under the voice, level with the music. Hit exactly on the cut or the punchline word.

## Recipe we use (scripts/mix_ep9.sh; reuse for every episode)
1. Mix voice + music outside Remotion (Remotion's audio render added a fizz/crackle on the voice above 6 kHz).
   Remotion renders only the SFX stem: `--codec=wav --props '{"withAudio":false}'`.
2. Voice: HPF 80 Hz, ~3:1 compression, dry.
3. Music: 20 dB under the voice under speech, 3 dB duck with a smooth per-sample curve, LP 8 kHz.
4. SFX: hits ~12–15 dB under the voice; 6–8 per minute.
5. Master: two-pass loudnorm to −14 LUFS, TP ≤ −2, no hard limiter.
