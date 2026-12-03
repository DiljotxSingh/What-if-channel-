"""Turn voiceover.words.json into named cue frames for the Remotion video.

Each cue is a phrase searched in order through the transcript (so repeated words resolve to the
next occurrence). Put "|" before the word the cue should land on; otherwise the first word is used.
Episode 1 (defaults):  python3 scripts/make_cues.py
Any episode:           python3 scripts/make_cues.py --words <words.json> --cues <cues.txt> --out <cues.ts>
A cues.txt file holds lines of the form "name: phrase" (same format as CUES below).
"""

import argparse

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FPS = 30
CUES = """
alarm: your alarm goes
snooze: you hit |snooze
calls: nobody calls
texts: nobody texts
phoneShows: your phone shows
zero: shows |zero
firstTime: for the first time
coffee: you make coffee
bus: outside a bus
busWord: a |bus sits
doors: doors open
engine: engine running
empty: empty
cart: a shopping cart
nobodyPush: nobody is pushing
knock: you knock on
swings: it swings open
tv: the tv is
eggs: a plate of eggs
jacket: a jacket lies
billion: there are about
lastNight: last night while
vanished: of them |vanished
exceptOne: except one
you1: one |you
title: so what if
wokeUp: the moment you
howWorks: here's how it
personGone: every person is
animal: every animal is
machine: every machine keeps
fix: and nobody is there
catch: that's the catch
didntStop: the world didn't
lastInstr: it's running on
everyClock: and every system
day1: day one
scared: you're scared for
realize: then you realize
free: everything is free
store: you walk into the biggest
doorsSlide: the doors slide
counter: nobody at the counter
takeTV: you take the best
onlyOne: then you remember
drive: you drive
redLights: red lights mean
fastest: you take the fastest
keys: the keys are
tenMin: ten minutes later
screaming: screaming with
pizza: you order a pizza
habit: out of habit
noAnswer: nobody answers
pizzaPlace: so you walk into the pizza
terrible: it's terrible
bestPizza: it's also the best
hotel: that night you sleep
jump: you jump on
roomService: you call room
nobodyComes: nobody comes
downstairs: so you go downstairs
firstClock: then the first clock
day2: day two
flicker: the lights flicker
die: then they die
plants: power plants need
shutting: with nobody at the controls
oneByOne: and one by one
nuclear: nuclear plants shut
rods: when something goes
worry: so that's one thing
yet: yet
phone40: your phone still
noSignal: no signal
flashlight: you use it as
clock2: second clock
fridge: the fridge
fourHours: without power food
freezer: a full freezer
afterThat: after that
smell: the whole city starts
learnFast: so you learn fast
canned: canned food
beansTuna: beans tuna corn
lowAcid: stays good for years
fillCart: you fill a
another: then another one
clock3: third clock
fuel: fuel
stale: gasoline goes stale
months: within a few months
fastCar: that fast car
countdown: it has a countdown
day3: day three
zoo: you walk into the city
keepers: the keepers are
animals: the animals aren't
lion: you don't open the lion
lonely: because you're lonely
giraffe: but you feed
lettuce: one of them eats
firstFace: it's the first face
nobodyWarns: and then there's the clock
silence: the silence
noTraffic: no traffic
noPlanes: no planes
noMusic: no music
talking: you start talking
narrate: you narrate your
goodnight: you say goodnight
day4: on day four
scratching: you hear |scratching
behind: behind it is
dog: it is a |dog
small: a small brown
ear: one ear that
wontStand: that |won't stand
bowl: his bowl is
emptyBowl: bowl is |empty
leash: his leash is
walk: for a |walk
nameTag: his name tag
biscuitWord: says |biscuit
dontCare: biscuit doesn't care
worldEnded: the world |ended
caresBeans: he cares that
beansWord: you have |beans
share: you share
always: you |always share
follows: he follows you
sleeps: he sleeps against
talkLoud: and when you talk
tilts: |tilts his head
twoWeeks: two weeks later
everyLight: and because every
stars: thousands of stars
milky: the milky way
roof: you lie on
seeIt: and you see it
dot: a bright white
faster: faster than a star
steady: steady
notBlinking: not blinking
planesBlink: planes blink
thisDoesnt: this doesn't
crosses: it crosses the
disappears: and disappears
knowWhat: you know what
iss: the international space
circles: it circles the
kilometers: kilometers up
onBoard: and it has had
sinceYear: since the year
heartStops: your heart stops
everyoneVanished: everyone on earth vanished
werent: but they weren't
noSleep: you don't sleep that
sunrise: at sunrise
extinguisher: fire extinguisher
sorry: sorry nobody
real: here's something real
astroRadio: astronauts on the station
handheldPick: an ordinary handheld
transmits: the station transmits
megahertz: mhz
findHandheld: you find a handheld
batteries: you find batteries
frequency: you find the frequency
static1: static
nextPass: you wait for the next
static2: static
thirdPass: third pass
barks: biscuit barks
voice: then a voice
crackly: crackly
asking: asking if anyone
press: you press the button
yourName: you tell them your name
busPizzaDog: you tell them about
laughingCrying: you're laughing and
calling: they've been calling
missionControl: mission control stopped
lastPeople: they thought they
wrong: turns out everybody
twoThings: but then they tell
first: first
docked: their ride home
bringDown: it can bring
team: but every landing
doctors: doctors
boats: boats
helicopters: helicopters
barelyStand: after months in space
nobodyWaiting: and this time nobody
exceptYou: except you
second: second
nightSide: every time they fly
nothing: there's nothing
darkness: total darkness
lastNight2: except last night
otherSide: on the other side
lightOn: a single light
off: then off
onAgain: then on again
threeTimes: three times
signal: like someone sending
someoneElse: someone else is
choose: so now you have
optA: option a
stay: stay
coast: get to the coast
optB: option b
go: go
findWhoever: find whoever
cantBoth: you can't do both
stationWait: the station won't
neither: and neither will
whatWould: what would you do
vote: vote a or b
part2: the most popular
beansCan: and if you would
like: hit like
"""


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--words", default=str(ROOT / "voiceover.words.json"))
    ap.add_argument("--cues", help="text file with 'name: phrase' lines (default: built-in Episode 1 list)")
    ap.add_argument("--out", default=str(ROOT / "src" / "full" / "cues.ts"))
    args = ap.parse_args()
    cue_text = Path(args.cues).read_text() if args.cues else CUES
    data = json.loads(Path(args.words).read_text())
    words = data["words"]
    toks = [norm(w["word"]) for w in words]
    out, pos, missing = {}, 0, []
    for line in cue_text.strip().splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        name, phrase = [p.strip() for p in line.split(":", 1)]
        hit = None
        # "a || b" = alternatives (e.g. "day two || day 2"); the earliest match after `pos` wins
        for alt in [a.strip() for a in phrase.split("||")]:
            parts = alt.split()
            alt_land = next((i for i, p in enumerate(parts) if p.startswith("|")), 0)
            target = [norm(p.lstrip("|")) for p in parts]
            for i in range(pos, len(toks) - len(target) + 1):
                if toks[i : i + len(target)] == target:
                    if hit is None or i < hit:
                        hit, land = i, alt_land
                    break
        if hit is None:
            missing.append(f"{name}: {phrase}")
            continue
        out[name] = round(words[hit + land]["start"] * FPS)
        pos = hit + 1
    end = round((words[-1]["end"] + 1.2) * FPS)
    lines = ["// Generated by scripts/make_cues.py from voiceover.words.json — do not edit by hand.", "export const CUE = {"]
    lines += [f"  {k}: {v}," for k, v in out.items()]
    lines += ["} as const;", "", "export type CueName = keyof typeof CUE;", f"export const VIDEO_FRAMES = {end};", ""]
    Path(args.out).write_text("\n".join(lines))
    print(f"{len(out)} cues written, video = {end} frames ({end / FPS:.1f}s)")
    if missing:
        print("MISSING:\n  " + "\n  ".join(missing))


if __name__ == "__main__":
    main()
