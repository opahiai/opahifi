const ohAssets = Object.freeze({
  cover: new URL("./assets/cover.webp", import.meta.url).href,
  art: new URL("./assets/art.webp", import.meta.url).href,
  master: new URL("./assets/master.png", import.meta.url).href
});

export const ohSongData = Object.freeze({
  id: "full-mindness",
  slug: "full-mindness",
  title: "Full-Mindness",
  titleLines: Object.freeze(["Full-", "Mindness"]),
  navLabel: "Full-Mindness",
  subtitle: "Namastay… haute mess",
  duration: "3:15",
  releaseDate: null,
  status: "development",
  lyricsStatus: "source-provided",
  assets: ohAssets,
  versions: Object.freeze([
    Object.freeze({
      id: "original",
      slug: "original",
      name: "Original",
      duration: "3:15",
      default: true,
      cover: ohAssets.cover,
      art: ohAssets.art,
      lyricsPath: "lyrics/full-mindness-v2.txt",
      platforms: Object.freeze({
        amazonMusic: "https://music.amazon.com/tracks/B0HTW3DHK6"
      })
    })
  ]),
  theme: Object.freeze({
    background: "#07152f",
    primary: "#22d9dd",
    secondary: "#5b2cff"
  }),
  opaverse: Object.freeze({
    subtitle: "Namastay… haute mess",
    summary: "Everyday chaos takes over. Calm is not the goal; surviving fabulously is.",
    featuredLine: "Pressure is the rhythm. Anxiety is the beat.",
    animationPreset: "pressure"
  }),
  lyrics: `Forget about a moment of release
It'll feel better with full-mindness surrender
Breathe, breathe, breathe

Bills, bills, bills — they love to stack
Spoons for days, but a knife you lack
No WiFi, no signal
Now that's a delight
Power's out, toe fight
But hey — candlelight

Breathe in the chaos
Exhale with flair
You're way out of control — but at least you're aware
Every move's a dare
All blows, no air
You speak swear
Take stress out dancin'
Wear despair like you care
Breathe, breathe, breathe

Close your eyes
Your thoughts wave hello, hiiieii
They're not clouds
They're a storm
They're not seeking freedom
They're moving in
Accept them or not, they brought a karaoke machine
Full-mindness is when you say:
I can't make peace
But I can make popcorn
Maybe

Breathe in the chaos
Exhale with flair
You're way out of control — but at least you're aware
Every move's a dare
All blows, no air
You speak swear
Take stress out dancin'
Wear despair like you care
Breathe, breathe, breathe

Being present isn't simple
It's tense, ha
Are you Dumbledore — chanting for defense?
Embrace the noise
The now is gone
Floor is lava
Keep jumpin' on and on and on

Repeat after me
Pressure is the rhythm
Anxiety is the beat

Breathe in the chaos
Exhale with flair
You're way out of control — but at least you're aware
Every move's a dare
All blows, no air
You speak swear
Take stress out dancin'
Wear despair like you care
Breathe, breathe, breathe

You're doing… not great but doing it fabulously
You serve meltdown like it's Prada
Namastay… haute mess`,
  developmentNotes: ``,
  share: Object.freeze({
    title: "Full-Mindness",
    text: null,
    url: null
  })
});
