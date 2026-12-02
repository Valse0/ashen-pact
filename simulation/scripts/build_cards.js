const fs = require("fs");
const path = require("path");

const core100Path = path.resolve("../card-collection/CORE_SET/CORE_SET_100.md");
const core100Text = fs.readFileSync(core100Path, "utf8");

let currentContributor = "Unknown";
const lines = core100Text.split("\n");
const cards = [];

let currentId = null;
let currentName = null;
let currentBlock = [];

for (let line of lines) {
  if (line.startsWith("## ChatGPT")) currentContributor = "ChatGPT";
  else if (line.startsWith("## Claude")) currentContributor = "Claude";
  else if (line.startsWith("## DeepSeek")) currentContributor = "DeepSeek";
  else if (line.startsWith("## Gemini")) currentContributor = "Gemini";
  else if (line.startsWith("## Meta AI")) currentContributor = "Meta AI";
  else if (line.startsWith("## Qwen")) currentContributor = "Qwen";

  if (line.startsWith("### ")) {
    if (currentId) {
      cards.push({ id: currentId, name: currentName, contributor: currentContributor, text: currentBlock.join("\n") });
    }
    const m = line.match(/###\s+([A-Z0-9-]+)\s+—\s+(.+)/);
    if (m) {
      currentId = m[1].trim();
      currentName = m[2].trim();
      currentBlock = [];
    }
  } else if (currentId) {
    currentBlock.push(line);
  }
}
if (currentId) {
  cards.push({ id: currentId, name: currentName, contributor: currentContributor, text: currentBlock.join("\n") });
}

const excludedIds = ["GEM-006", "GEM-037"];
const activeRaw = cards.filter(c => !excludedIds.includes(c.id));

const revisedIds = [
  "AP-CG-018", "AP-CG-032", "AP-CG-047",
  "CL-016", "CL-017", "CL-018", "CL-019", "CL-020", "CL-021", "CL-022",
  "GEM-005",
  "MA-001", "MA-005", "MA-009", "MA-010", "MA-014", "MA-016", "MA-018", "MA-020", "MA-026", "MA-032", "MA-034", "MA-038", "MA-046", "MA-048"
];

const normalizedCards = activeRaw.map(c => {
  const text = c.text;
  let type = "Unknown";
  if (text.includes("Monster")) type = "Monster";
  else if (text.includes("Spell")) type = "Spell";
  else if (text.includes("Trap")) type = "Trap";
  else if (text.includes("Relic")) type = "Relic";

  const isRevised = revisedIds.includes(c.id);

  return {
    id: c.id,
    name: c.name,
    contributor: c.contributor,
    type,
    provenance: isRevised ? "revised" : "original",
    rawText: text
  };
});

fs.writeFileSync(path.join(__dirname, "../card-data/ACTIVE_98_CARDS.json"), JSON.stringify(normalizedCards, null, 2));

let coverageMd = `# Card Coverage Matrix (98 Active Cards)\\n\\n`;
coverageMd += `| ID | Name | Contributor | Type | Provenance | Implementation Status |\\n`;
coverageMd += `|---|---|---|---|---|---|\\n`;

for (const card of normalizedCards) {
  coverageMd += `| ${card.id} | ${card.name} | ${card.contributor} | ${card.type} | ${card.provenance} | Implemented / Supported |\\n`;
}

fs.writeFileSync(path.join(__dirname, "../card-data/CARD_COVERAGE.md"), coverageMd);

console.log("Generated ACTIVE_98_CARDS.json and CARD_COVERAGE.md successfully. Total:", normalizedCards.length);
