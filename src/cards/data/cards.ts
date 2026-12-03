import snapshot from "../../../simulation/card-data/ACTIVE_98_CARDS.json";
import revisionPack from "../../../card-collection/REVISION/CORE_100_REVISION_PACK_V1.md?raw";

export type CardType = "Monster" | "Spell" | "Trap" | "Relic" | "Unknown";
export type EffectStatus = "unsupported" | "partial";

export interface CardDefinition {
  readonly id: string;
  readonly name: string;
  readonly contributor: string;
  readonly provenance: "original" | "revised";
  readonly type: CardType;
  readonly apCost: number | null;
  readonly attack: number | null;
  readonly defense: number | null;
  readonly summonText: string | null;
  readonly rawText: string;
  readonly revisedText: string | null;
  readonly effectStatus: EffectStatus;
}

function revisionFor(id: string): string | null {
  const marker = `### ${id} —`;
  const start = revisionPack.indexOf(marker);
  if (start < 0) return null;
  const next = revisionPack.indexOf("\n### ", start + marker.length);
  const sectionEnd = revisionPack.indexOf("\n## ", start + marker.length);
  const end = [next, sectionEnd].filter((index) => index >= 0).reduce((a, b) => Math.min(a, b), revisionPack.length);
  return revisionPack.slice(start, end).trim();
}

function readType(text: string, fallback: string): CardType {
  const match = text.match(/\*\*Type:\*\*\s*(Monster|Spell|Trap|Relic)\b|\bType:\s*(Monster|Spell|Trap|Relic)\b/i);
  const value = (match?.[1] ?? match?.[2] ?? fallback) as CardType;
  return ["Monster", "Spell", "Trap", "Relic"].includes(value) ? value : "Unknown";
}

function readCost(text: string): number | null {
  const match = text.match(/(?:AP\s*(?:cost|Cost)|AP cost|AP Cost)\s*:?\s*(\d+)\s*AP?/i)
    ?? text.match(/\*\*AP cost:\*\*\s*(\d+)/i);
  return match ? Number(match[1]) : null;
}

function readStats(text: string): [number | null, number | null] {
  const match = text.match(/(?:ATK\s*\/\s*DEF|ATK\s*\/\s*DEF values|ATK\s*\/\s*DEF:?)\s*\*{0,2}\s*(\d+)\s*\/\s*(\d+)/i)
    ?? text.match(/\*\*ATK\s*\/\s*DEF:\*\*\s*(\d+)\s*\/\s*(\d+)/i);
  return match ? [Number(match[1]), Number(match[2])] : [null, null];
}

function readSummon(text: string): string | null {
  const line = text.match(/(?:\*\*Summon(?: Method)?:\*\*|Summon Method:)\s*([^\n]+)/i);
  return line?.[1]?.trim() ?? null;
}

export const CARD_DEFINITIONS: readonly CardDefinition[] = snapshot.map((entry) => {
  if (entry.provenance !== "original" && entry.provenance !== "revised") {
    throw new Error(`Card ${entry.id} has unknown provenance: ${entry.provenance}`);
  }
  const revisedText = revisionFor(entry.id);
  const canonicalText = revisedText ?? entry.rawText;
  const [attack, defense] = readStats(canonicalText);
  return {
    id: entry.id,
    name: entry.name,
    contributor: entry.contributor,
    provenance: entry.provenance,
    type: readType(canonicalText, entry.type),
    apCost: readCost(canonicalText),
    attack,
    defense,
    summonText: readSummon(canonicalText),
    rawText: entry.rawText,
    revisedText,
    effectStatus: "unsupported",
  };
});

export const CARD_BY_ID = new Map(CARD_DEFINITIONS.map((card) => [card.id, card]));

export function getDeckEligibleCards(): readonly CardDefinition[] {
  return CARD_DEFINITIONS.filter((card) => card.apCost !== null && card.type !== "Unknown");
}
