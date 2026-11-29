// Single source of truth for the site's information architecture. Both the
// persistent Nav and the home index render from this catalog, so the two
// surfaces can never drift.
//
// `tier` splits the app into the fretboard-first tools that stay visible in the
// top nav ("primary") and the everything-else tools demoted under an "Other"
// menu ("other"), still grouped by category.

export type NavTier = "primary" | "other";

export type NavEntry = {
  to: string;
  /** Short label used in the top nav. */
  label: string;
  /** Full title used on the home index cards. */
  title: string;
  /** One-line description used on the home index cards. */
  body: string;
  group: string;
  tier: NavTier;
  featured?: boolean;
};

export type NavGroup = {
  label: string;
  tag: string;
  tier: NavTier;
  entries: NavEntry[];
};

export const NAV_CATALOG: NavEntry[] = [
  // ── Primary · Scales ──
  {
    to: "/shape-explorer",
    label: "Shape Explorer",
    title: "Shape Explorer",
    body: "Focus on one shape or see them all in an overview grid. Pick a key and system — fret numbers reflect the real neck.",
    group: "Scales",
    tier: "primary",
  },
  {
    to: "/scale-positions",
    label: "Systems",
    title: "Systems",
    body: "The whole neck at once: all 7 positions across 3nps, CAGED, and symmetric systems, paired or merged into one view. 3nps has a closed-position variant.",
    group: "Scales",
    tier: "primary",
  },

  // ── Primary · Pentatonic ──
  {
    to: "/pentatonic-triads",
    label: "Pentatonic Triads",
    title: "Pentatonic Triads",
    body: "Triad intervals (root, 3rd, 5th) mapped across all 5 boxes — see how they connect over position boundaries.",
    group: "Pentatonic",
    tier: "primary",
  },
  {
    to: "/pentatonic-colors",
    label: "Colors",
    title: "Pentatonic Colors",
    body: "Box 1 of the minor or major pentatonic, layered with color notes from Aeolian, Dorian, Phrygian, Lydian, and more.",
    group: "Pentatonic",
    tier: "primary",
  },
  {
    to: "/interval-shapes",
    label: "Intervals",
    title: "Interval Shapes",
    body: "The recurring two-string shapes inside every pentatonic position. Diagram and flashcard modes, major and minor.",
    group: "Pentatonic",
    tier: "primary",
  },

  // ── Primary · Harmony ──
  {
    to: "/chord-voicings",
    label: "Chords",
    title: "Chord Voicings",
    body: "All 5 CAGED shapes for major, minor, and seventh chords — root, 3rd, 5th, and 7th color-coded across every voicing.",
    group: "Harmony",
    tier: "primary",
  },
  {
    to: "/arpeggio-maps",
    label: "Arpeggios",
    title: "Arpeggio Maps",
    body: "Chord-tone positions for the 5 CAGED shapes — exactly where root, 3rd, 5th, and 7th land for each arpeggio.",
    group: "Harmony",
    tier: "primary",
  },

  // ── Primary · Drills ──
  {
    to: "/note-recognition",
    label: "Note Recognition",
    title: "Note Recognition",
    body: "Name the highlighted fretboard note. Build instant recall across any string, fret range, and note type.",
    group: "Drills",
    tier: "primary",
  },
  {
    to: "/chord-tones",
    label: "Chord Tones",
    title: "Chord Tones",
    body: "Name the degree of each highlighted note in a scale shape — pentatonic boxes, blues, and diatonic positions.",
    group: "Drills",
    tier: "primary",
  },

  // ── Other · Notation ──
  {
    to: "/scale-builder",
    label: "Scale Builder",
    title: "Scale Builder",
    body: "Five scale formulas in any key — names or notation, with reference and exercise modes.",
    group: "Notation",
    tier: "other",
  },
  {
    to: "/staff-notes",
    label: "Staff Notes",
    title: "Staff Notes",
    body: "Read treble-clef notes on the staff, from C4 to B5 across naturals and accidentals.",
    group: "Notation",
    tier: "other",
  },

  // ── Other · Theory ──
  {
    to: "/circle-of-fifths",
    label: "Circle of Fifths",
    title: "Circle of Fifths",
    body: "An interactive circle with diatonic chords for any key you land on.",
    group: "Theory",
    tier: "other",
  },
  {
    to: "/math-chords",
    label: "Math Chords",
    title: "Math Chords",
    body: "An extended-voicing lab for math rock: movable maj7, m7, dom7, m7♭5 and nine-chords in any key, plus a progression builder you can hear.",
    group: "Theory",
    tier: "other",
  },

  // ── Other · Practice & Routines ──
  {
    to: "/morning-coffee",
    label: "Morning Coffee",
    title: "Morning Coffee",
    body: "Your daily routine: major scales, triads, pentatonics, and broken intervals across all 12 keys. Based on Alex Rockwell's method. Do it every day.",
    group: "Practice & Routines",
    tier: "other",
    featured: true,
  },
  {
    to: "/pentatonic-practice",
    label: "Pentatonic",
    title: "Pentatonic Practice",
    body: "A six-step routine for total pentatonic command — memorize, place, transpose, connect, then improvise. With metronome, timer, and key drone.",
    group: "Practice & Routines",
    tier: "other",
  },
  {
    to: "/caged-immersion",
    label: "CAGED Immersion",
    title: "CAGED Immersion",
    body: "Guthrie Trapp's CAGED / 1-4-5 method in two modules: the core concepts and seven transposable exercises. Pick a key, turn on the drone, and play.",
    group: "Practice & Routines",
    tier: "other",
  },
  {
    to: "/writing-scales",
    label: "Writing Ideas",
    title: "Writing with Scales",
    body: "An interactive lesson on writing with scales: see the neck as octave chunks, find any root, target chord tones, and bend major into Lydian. Pick a key — every diagram follows it.",
    group: "Practice & Routines",
    tier: "other",
  },
  {
    to: "/metronome",
    label: "Metronome",
    title: "Metronome",
    body: "A standalone practice station: a big beat-dial metronome with tap tempo, a tempo trainer that ramps for you, a timer, and a key drone.",
    group: "Practice & Routines",
    tier: "other",
  },
  {
    to: "/practice-log",
    label: "Practice Log",
    title: "Practice Log",
    body: "A running history of your practice, filled in automatically as the timer runs. Time per day, per tool, per section.",
    group: "Practice & Routines",
    tier: "other",
  },
];

// Group metadata in display order (used by both Nav and home).
const GROUP_META: { label: string; tag: string; tier: NavTier }[] = [
  { label: "Scales", tag: "Reference", tier: "primary" },
  { label: "Pentatonic", tag: "Reference", tier: "primary" },
  { label: "Harmony", tag: "Reference", tier: "primary" },
  { label: "Drills", tag: "Active recall", tier: "primary" },
  { label: "Notation", tag: "Reference", tier: "other" },
  { label: "Theory", tag: "Reference", tier: "other" },
  { label: "Practice & Routines", tag: "Metered practice", tier: "other" },
];

export const NAV_GROUPS: NavGroup[] = GROUP_META.map((meta) => ({
  ...meta,
  entries: NAV_CATALOG.filter((e) => e.group === meta.label),
}));

export const PRIMARY_GROUPS: NavGroup[] = NAV_GROUPS.filter(
  (g) => g.tier === "primary",
);

export const OTHER_GROUPS: NavGroup[] = NAV_GROUPS.filter(
  (g) => g.tier === "other",
);
