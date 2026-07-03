import type { TimeSig } from "./practiceStation";

// ─── Drum kits ──────────────────────────────────────────────────────────────
// Real drum samples served from public/drums/. Each piece is an array of URLs so
// kits with alternate hits (A/B, 1/2) can round-robin — avoiding the "machine
// gun" effect of one sample retriggering. Single-sample pieces are length-1.

export type DrumPiece = "kick" | "snare" | "hat";

export type DrumKit = {
  id: string;
  name: string;
  kick: string[];
  snare: string[];
  hat: string[];
};

export const DRUM_KITS: DrumKit[] = [
  {
    id: "royster-rock",
    name: "Royster Rock",
    kick: ["/drums/kicks/royster-rock.wav"],
    snare: ["/drums/snares/royster-rock.wav"],
    hat: ["/drums/hihats/royster-rock-1.wav", "/drums/hihats/royster-rock-2.wav"],
  },
  {
    id: "royster-thick",
    name: "Royster Thick",
    kick: ["/drums/kicks/royster-thick.wav"],
    snare: ["/drums/snares/royster-thick.wav"],
    hat: ["/drums/hihats/royster-thick-1.wav", "/drums/hihats/royster-thick-2.wav"],
  },
  {
    id: "pridgen",
    name: "Pridgen",
    kick: ["/drums/kicks/pridgen-default.wav"],
    snare: ["/drums/snares/pridgen-default.wav"],
    hat: ["/drums/hihats/pridgen-default-1.wav", "/drums/hihats/pridgen-default-2.wav"],
  },
  {
    id: "rock-kit",
    name: "Rock Kit",
    kick: ["/drums/kicks/Rock-Kit-Kick-ff-1.wav", "/drums/kicks/Rock-Kit-Kick-ff-2.wav"],
    snare: ["/drums/snares/Rock-Snare-ff-1.wav", "/drums/snares/Rock-Snare-ff-2.wav"],
    hat: ["/drums/hihats/Rock-Kit-HiHat-Shank-1.wav", "/drums/hihats/Rock-Kit-HiHat-Shank-2.wav"],
  },
  {
    id: "slingerland",
    name: "Slingerland",
    kick: ["/drums/kicks/Slingerland-Kit-Kick-A.wav", "/drums/kicks/Slingerland-Kit-Kick-B.wav"],
    snare: ["/drums/snares/Ludwig-Snare-A.wav", "/drums/snares/Ludwig-Snare-B.wav"],
    hat: [
      "/drums/hihats/Slingerland-Kit-SabianHHX-HiHat-Closed-A.wav",
      "/drums/hihats/Slingerland-Kit-SabianHHX-HiHat-Closed-B.wav",
    ],
  },
];

export const DEFAULT_DRUM_KIT = "royster-rock";

export function kitById(id: string): DrumKit {
  return DRUM_KITS.find((k) => k.id === id) ?? DRUM_KITS[0];
}

// Every URL across every kit — used to preload/decode.
export function allKitUrls(kit: DrumKit): string[] {
  return [...kit.kick, ...kit.snare, ...kit.hat];
}

// Relative gain per piece at full volume (hats sit under kick/snare).
export const DRUM_GAIN: Record<DrumPiece, number> = { kick: 1.0, snare: 0.9, hat: 0.5 };

// ─── Beat pattern ─────────────────────────────────────────────────────────────
// Map a meter to the beat indices that get a kick / snare. Hi-hats play on every
// subdivision slot regardless (so the ♩/♫/triplet control is the hat rate), and
// are not represented here.
//
//   Simple meters (one group — 4/4, 3/4, 2/4): a backbeat — kick on even beats,
//     snare on odd → 4/4 K[0,2] S[1,3].
//   Grouped / compound meters (5/4, 6/8, 9/8, odd math-rock groupings): alternate
//     per group start — kick on even-index group starts, snare on odd → 6/8 K[0] S[3].
//
// Beat 0 is always a kick.

export function drumHits(sig: TimeSig): { kick: Set<number>; snare: Set<number> } {
  const kick = new Set<number>();
  const snare = new Set<number>();

  if (sig.groups.length <= 1) {
    for (let b = 0; b < sig.num; b++) {
      (b % 2 === 0 ? kick : snare).add(b);
    }
  } else {
    const starts = [...sig.starts].sort((a, b) => a - b);
    starts.forEach((s, i) => {
      (i % 2 === 0 ? kick : snare).add(s);
    });
  }

  return { kick, snare };
}
