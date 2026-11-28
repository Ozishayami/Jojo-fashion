// Suit measurements: the single source of truth for the guide, the
// product "made to measure" form, the saved profile and the WhatsApp order.

export type MeasureKey =
  | "bust"
  | "waist"
  | "hips"
  | "shoulder"
  | "sleeve"
  | "bicep"
  | "backLength"
  | "jacketLength"
  | "thigh"
  | "inseam"
  | "trouserLength"
  | "skirtLength";

export type Measure = {
  key: MeasureKey;
  label: string;
  how: string;
  tip: string;
  group: "body" | "jacket" | "trousers" | "skirt";
};

export const MEASURES: Measure[] = [
  // Core body
  {
    key: "bust",
    label: "Bust",
    group: "body",
    how: "Wrap the tape around the fullest part of your bust, under your arms and straight across your back.",
    tip: "Wear the bra you'll wear with the suit. Breathe normally; don't hold your breath.",
  },
  {
    key: "waist",
    label: "Waist",
    group: "body",
    how: "Measure around your natural waist, the narrowest part of your torso, usually just above the belly button.",
    tip: "Bend to one side: the crease that forms is your natural waist.",
  },
  {
    key: "hips",
    label: "Hips",
    group: "body",
    how: "Stand with feet together and measure around the fullest part of your hips and seat.",
    tip: "Check in a mirror that the tape is level all the way round.",
  },
  // Jacket
  {
    key: "shoulder",
    label: "Shoulder width",
    group: "jacket",
    how: "Across your back, measure from the edge of one shoulder bone to the other, following the curve of your upper back.",
    tip: "This one is much easier with a friend. Feel for the bony point where your shoulder meets your arm.",
  },
  {
    key: "sleeve",
    label: "Sleeve length",
    group: "jacket",
    how: "With your arm relaxed and slightly bent, measure from the shoulder point, over the elbow, down to your wrist bone.",
    tip: "For a sleeve that shows a little shirt cuff, stop at the wrist bone. Add ½ in (1 cm) for a longer sleeve.",
  },
  {
    key: "bicep",
    label: "Upper arm",
    group: "jacket",
    how: "Measure around the fullest part of your upper arm, midway between shoulder and elbow.",
    tip: "Keep your arm relaxed by your side, not flexed.",
  },
  {
    key: "backLength",
    label: "Back length",
    group: "jacket",
    how: "From the bone at the base of your neck (the nape), measure straight down your spine to your natural waist.",
    tip: "Tie a ribbon or string around your waist first so the end point is easy to find.",
  },
  {
    key: "jacketLength",
    label: "Jacket length",
    group: "jacket",
    how: "From the nape of your neck, measure straight down your back to where you want the jacket to end.",
    tip: "Hip-bone length is classic; to the top of the thigh is longline. Tell us your preference in the notes.",
  },
  // Trousers
  {
    key: "thigh",
    label: "Thigh",
    group: "trousers",
    how: "Measure around the fullest part of one thigh, just below the crotch.",
    tip: "Stand with your weight evenly on both feet.",
  },
  {
    key: "inseam",
    label: "Inseam",
    group: "trousers",
    how: "Measure from the top of your inner thigh straight down to where you want the trousers to end.",
    tip: "Easiest method: measure the inseam of trousers that already fit you well, laid flat.",
  },
  {
    key: "trouserLength",
    label: "Trouser length",
    group: "trousers",
    how: "From your natural waist, measure down the outside of your leg to the floor, or to where the hem should fall.",
    tip: "Wear the shoes you'll pair with the suit, heels make a real difference.",
  },
  // Skirt
  {
    key: "skirtLength",
    label: "Skirt length",
    group: "skirt",
    how: "From your natural waist, measure down the side of your leg to where you want the skirt hem to sit.",
    tip: "Just above the knee is classic; mid-calf for a midi.",
  },
];

export const GROUPS: { id: Measure["group"]; title: string; note: string }[] = [
  { id: "body", title: "Body", note: "Needed for every piece." },
  { id: "jacket", title: "Jacket & waistcoat", note: "For blazers, suit jackets and waistcoats." },
  { id: "trousers", title: "Trousers", note: "For trouser suits and tailored trousers." },
  { id: "skirt", title: "Skirt", note: "For skirt suits and skirts." },
];

export type FitType = "suit" | "skirt-suit" | "jacket" | "trousers" | "skirt" | "waistcoat";

const BODY: MeasureKey[] = ["bust", "waist", "hips"];
const JACKET: MeasureKey[] = ["shoulder", "sleeve", "bicep", "backLength", "jacketLength"];
const TROUSERS: MeasureKey[] = ["thigh", "inseam", "trouserLength"];

export const FIELDS_FOR: Record<FitType, MeasureKey[]> = {
  suit: [...BODY, ...JACKET, ...TROUSERS],
  "skirt-suit": [...BODY, ...JACKET, "skirtLength"],
  jacket: [...BODY, ...JACKET],
  trousers: ["waist", "hips", ...TROUSERS],
  skirt: ["waist", "hips", "skirtLength"],
  waistcoat: [...BODY, "backLength", "jacketLength"],
};

export const labelOf = (k: MeasureKey) => MEASURES.find((m) => m.key === k)!.label;
export const numberOf = (k: MeasureKey) => MEASURES.findIndex((m) => m.key === k) + 1;

export type Measurements = Partial<Record<MeasureKey, string>> & {
  unit: "in" | "cm";
  height?: string;
  notes?: string;
};

// Saved profile: filled in once on /measurements, reused on every product.
const PROFILE_KEY = "jojos-measurements-v1";

export function loadProfile(): Measurements | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Measurements) : null;
  } catch {
    return null;
  }
}

export function saveProfile(m: Measurements) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(m));
  } catch {}
}

export function describe(m: Measurements, keys?: MeasureKey[]) {
  const list = (keys ?? MEASURES.map((x) => x.key)).filter((k) => m[k]);
  const parts = list.map((k) => `${labelOf(k)} ${m[k]}${m.unit}`);
  if (m.height) parts.unshift(`Height ${m.height}${m.unit}`);
  return parts.join(", ");
}
