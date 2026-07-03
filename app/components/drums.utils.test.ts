import { describe, it, expect } from "vitest";
import { drumHits, DRUM_KITS, allKitUrls } from "./drums.utils";
import {
  TIME_SIGS,
  effectiveSig,
  groupingsFor,
  type TimeSig,
} from "./practiceStation";

function sigById(id: string): TimeSig {
  const s = TIME_SIGS.find((t) => t.id === id);
  if (!s) throw new Error(`no sig ${id}`);
  return s;
}

// "K:0,2 S:1,3" — sorted, for readable assertions.
function fmt(sig: TimeSig): string {
  const { kick, snare } = drumHits(sig);
  const list = (s: Set<number>) => [...s].sort((a, b) => a - b).join(",");
  return `K:${list(kick)} S:${list(snare)}`;
}

describe("drumHits — spot checks", () => {
  it("4/4 is a backbeat: kick 1&3, snare 2&4", () => {
    expect(fmt(sigById("4/4"))).toBe("K:0,2 S:1,3");
  });
  it("2/4: kick 1, snare 2", () => {
    expect(fmt(sigById("2/4"))).toBe("K:0 S:1");
  });
  it("3/4: kick 1&3, snare 2", () => {
    expect(fmt(sigById("3/4"))).toBe("K:0,2 S:1");
  });
  it("6/8 [3,3]: kick on 1, snare on 4", () => {
    expect(fmt(sigById("6/8"))).toBe("K:0 S:3");
  });
  it("9/8 [3,3,3]: kick on 1&7, snare on 4", () => {
    expect(fmt(sigById("9/8"))).toBe("K:0,6 S:3");
  });
  it("7/8 [2,2,3]: kick on 1&5, snare on 3", () => {
    expect(fmt(sigById("7/8"))).toBe("K:0,4 S:2");
  });
  it("5/4 [3,2]: kick on 1, snare on 4", () => {
    expect(fmt(sigById("5/4"))).toBe("K:0 S:3");
  });
});

describe("drumHits — invariants over all meters and groupings", () => {
  // Every base meter, plus every math-rock grouping variant where they exist.
  const sigs: TimeSig[] = [];
  for (const base of TIME_SIGS) {
    const opts = groupingsFor(base.num);
    if (opts) {
      for (const o of opts) sigs.push(effectiveSig(base.id, o.groups));
    } else {
      sigs.push(base);
    }
  }

  it("covers the whole parameter space", () => {
    expect(sigs.length).toBeGreaterThan(TIME_SIGS.length);
  });

  for (const sig of sigs) {
    const desc = `${sig.id} [${sig.groups.join(",")}]`;
    it(`${desc}: indices in range, disjoint, downbeat is a kick`, () => {
      const { kick, snare } = drumHits(sig);
      for (const i of [...kick, ...snare]) {
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThan(sig.num);
      }
      // no index is both kick and snare
      for (const i of kick) expect(snare.has(i)).toBe(false);
      // at least one of each, and beat 0 always kicks
      expect(kick.size).toBeGreaterThan(0);
      expect(snare.size).toBeGreaterThan(0);
      expect(kick.has(0)).toBe(true);
    });
  }
});

describe("DRUM_KITS", () => {
  it("every kit has at least one sample per piece and unique ids", () => {
    const ids = new Set<string>();
    for (const kit of DRUM_KITS) {
      expect(kit.kick.length).toBeGreaterThan(0);
      expect(kit.snare.length).toBeGreaterThan(0);
      expect(kit.hat.length).toBeGreaterThan(0);
      expect(ids.has(kit.id)).toBe(false);
      ids.add(kit.id);
      for (const url of allKitUrls(kit)) expect(url.startsWith("/drums/")).toBe(true);
    }
  });
});
