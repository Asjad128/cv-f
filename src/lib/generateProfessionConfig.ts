import { FILE_NAMES } from "./profession-files";

type ProfessionConfig = {
  keywords: string[];
  image: string;
  emoji: string;
  color: string;
};

const DEFAULT_EMOJI = "⭐";
const DEFAULT_COLOR = "from-primary to-secondary";

// Simple emoji rules based on profession words
function guessEmoji(name: string): string {
  const n = name.toLowerCase();

  if (n.includes("doctor") || n.includes("surgeon") || n.includes("dentist")) return "🩺";
  if (n.includes("engineer") || n.includes("mechanic") || n.includes("technician")) return "⚙️";
  if (n.includes("teacher") || n.includes("professor") || n.includes("student")) return "📚";
  if (n.includes("pilot") || n.includes("air")) return "✈️";
  if (n.includes("police") || n.includes("army") || n.includes("soldier") || n.includes("ips") || n.includes("ias")) return "🛡️";
  if (n.includes("scientist") || n.includes("chemist") || n.includes("biologist") || n.includes("zoologist")) return "🔬";
  if (n.includes("artist") || n.includes("designer")) return "🎨";
  if (n.includes("business") || n.includes("ceo") || n.includes("entrepreneur") || n.includes("manager")) return "💼";
  if (n.includes("programmer") || n.includes("developer") || n.includes("software") || n.includes("hacker")) return "💻";
  if (n.includes("journalist") || n.includes("reporter") || n.includes("host")) return "🎙️";
  if (n.includes("photographer")) return "📷";
  if (n.includes("musician") || n.includes("singer")) return "🎵";
  if (n.includes("chef") || n.includes("baker")) return "👨‍🍳";
  if (n.includes("farmer") || n.includes("agriculture")) return "🌾";
  if (n.includes("driver")) return "🚗";
  if (n.includes("writer") || n.includes("poet")) return "✍️";
  if (n.includes("yoga") || n.includes("therapist")) return "🧘";
  if (n.includes("politician") || n.includes("mp")) return "🏛️";

  return DEFAULT_EMOJI;
}

// Simple color cycling
const COLOR_PALETTE = [
  "from-blue-500 to-cyan-400",
  "from-red-500 to-pink-400",
  "from-orange-500 to-yellow-400",
  "from-green-500 to-emerald-400",
  "from-purple-500 to-violet-400",
  "from-indigo-500 to-blue-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
  "from-slate-500 to-gray-400",
  "from-emerald-500 to-green-400",
];

function cleanName(file: string): string {
  return file
    .replace(/\.[^/.]+$/, "")       // remove extension
    .replace(/[-_]/g, " ")          // replace - and _
    .replace(/\s+/g, " ")           // normalize spaces
    .trim();
}

function generateKeywords(name: string): string[] {
  const base = name.toLowerCase();

  // Remove anything inside parentheses
  const withoutParens = base.replace(/\(.*?\)/g, "").trim();

  // Split on space and hyphen
  const parts = withoutParens
    .split(/[\s-]+/)
    .map(w => w.trim())
    .filter(w => w.length > 2);

  // Add:
  // 1. Full cleaned phrase
  // 2. Individual words
  // 3. Original base (for safety)
  const keywords = [
    base,              // "carpenter (woodworker)"
    withoutParens,    // "carpenter"
    ...parts,         // ["carpenter"]
  ];

  return Array.from(new Set(keywords));
}


const configs: ProfessionConfig[] = FILE_NAMES.map((file, index) => {
  const clean = cleanName(file);
  const keywords = generateKeywords(clean);

  return {
    keywords,
    image: `/profession-images/${file}`,
    emoji: guessEmoji(clean),
    color: COLOR_PALETTE[index % COLOR_PALETTE.length],
  };
});

// Print result as ready-to-paste TS code
console.log("export const PROFESSION_CONFIGS = ");
console.log(JSON.stringify(configs, null, 2));
console.log(" as const;");
