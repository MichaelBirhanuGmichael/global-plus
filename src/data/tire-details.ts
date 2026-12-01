/*
 * Wheel position and selling points for each tire pattern, keyed by the slug in tires.ts.
 * Source: the product pages on effiplustires.com, read 1 December 2026 (wording lightly edited).
 * Overload percentages and "up to ... kg" claims are left out on purpose: the rated loads are in the
 * specification table. A pattern with no entry here simply shows no position or features.
 */

export type Wheel = "steer" | "drive" | "trailer" | "all";
export type Feature = { title: string; text: string };
export type TireDetail = { wheels: Wheel[]; features: Feature[] };

const f = (title: string, text: string): Feature => ({ title, text });

export const tireDetails: Record<string, TireDetail> = {
  // ---------- Off road ----------
  "am4s-q699": {
    wheels: ["all"],
    features: [
      f("Longer tire life", "Sidewall protection guards against punctures, and the high-saturation tread pattern extends service life."),
      f("Self-cleaning tread", "The groove design ejects stones efficiently."),
    ],
  },
  "am4s-m688": {
    wheels: ["drive"],
    features: [
      f("Longer tire life", "A wide 250 mm contact patch improves puncture resistance, and the deep 23 mm tread resists cuts."),
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
      f("Retreadability", "The reinforced carcass lowers the total cost of ownership through retreading."),
    ],
  },
  "am4s-q668x": {
    wheels: ["all"],
    features: [
      f("Drive traction", "The lateral block tread improves traction."),
      f("Impact resistance", "A reinforced structure improves impact resistance and durability."),
      f("Cut-resistant compound", "Gives better puncture resistance on rough ground."),
      f("Reinforced bead", "The bead design supports heavy loads."),
    ],
  },
  "am4s-q689": {
    wheels: ["all"],
    features: [
      f("Reinforced bead", "Built for reliable heavy-duty performance."),
      f("Strong casing", "Improves structural integrity, safety and retreadability."),
      f("Deep tread blocks", "Better traction and stability on mining roads."),
      f("Cut-resistant compound", "Extends tire life in harsh conditions."),
    ],
  },
  "am4s-q659": {
    wheels: ["drive"],
    features: [
      f("High-strength carcass", "Improves structural integrity and safety for greater long-term value."),
      f("Cut-resistant crown", "A reinforced crown and cut-resistant compound give stronger puncture resistance and better rough-road performance."),
      f("Reinforced bead", "The bead design raises load capacity for heavy-duty work."),
    ],
  },
  "wolf-do": {
    wheels: ["drive"],
    features: [
      f("Retreadability", "High-tensile steel wires lower the total cost of ownership through retreading."),
      f("Longer tire life", "A cut-resistant compound extends service life."),
      f("Heavy loading", "A reinforced nylon chafer on the 12.00R20 supports higher loading capacity."),
    ],
  },

  // ---------- Mix road ----------
  "am4s-m618": {
    wheels: ["drive"],
    features: [
      f("Traction and grip", "The tractive pattern gives more grip on complex roads."),
      f("Heat dissipation", "Cooling slots on the shoulder release heat faster."),
    ],
  },
  "am4s-m628": {
    wheels: ["drive"],
    features: [
      f("Longer tire life", "The pattern design brings better wear resistance."),
      f("Traction and grip", "The tractive pattern gives more grip on complex roads."),
      f("Heavy loading", "A reinforced bead filler on the 315/80R22.5 supports higher loading capacity."),
    ],
  },
  "am4s-m636x": {
    wheels: ["drive"],
    features: [
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
      f("Heat dissipation", "Wider cooling grooves release heat faster."),
    ],
  },
  "am4s-m696x": {
    wheels: ["drive"],
    features: [
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
      f("Traction and grip", "The tractive pattern gives more grip on complex roads."),
    ],
  },
  "am4s-m698x": {
    wheels: ["all"],
    features: [
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
      f("Impact resistance", "High-tensile steel wires resist impacts and punctures."),
      f("Self-cleaning tread", "The groove design ejects stones and mud efficiently."),
    ],
  },
  "am4s-m777": {
    wheels: ["drive"],
    features: [
      f("Self-cleaning tread", "The directional pattern improves mud shedding and stone ejection."),
      f("Longer service life", "A 5% increase in tread compound density and wear volume."),
      f("Fewer failures", "Enlarged tread blocks and a reinforced crown reduce tread chunking."),
    ],
  },
  "moby-r261": {
    wheels: ["steer", "trailer"],
    features: [
      f("Stone and mud shedding", "Keeps good traction on mixed surfaces."),
      f("Longer tire life", "Asymmetrical grooves resist punctures, and a 310 mm contact patch improves wear."),
      f("Even wear", "The design helps prevent uneven shoulder wear."),
      f("Fewer failures", "An improved wear-resistant compound reduces uneven tread wear."),
    ],
  },
  "moby-r802": {
    wheels: ["all"],
    features: [
      f("Traction and grip", "The semi-open shoulder gives more grip on complex roads."),
      f("Longer tire life", "The self-cleaning design improves puncture resistance."),
    ],
  },
  "moby-r802x": {
    wheels: ["all"],
    features: [
      f("Heavy loading", "A double-layer nylon chafer supports higher loading capacity."),
      f("Self-cleaning tread", "Ejects stones and mud efficiently, reducing tire failures."),
    ],
  },
  "moby-r802xl": {
    wheels: ["all"],
    features: [
      f("Strong casing", "The casing design improves load capacity."),
      f("Cooler running", "The shoulder design reduces heat build-up for longer life."),
      f("Impact resistance", "A reinforced steel casing gives stable performance."),
    ],
  },
  "moby-r803x": {
    wheels: ["all"],
    features: [
      f("Even wear", "The closed shoulder reduces uneven wear and shoulder tearing."),
      f("Reinforced bead", "The profile and bead structure reduce bead separation."),
      f("Heat control", "A special compound reduces heat generation, and pre-vulcanisation helps prevent shoulder separation."),
    ],
  },
  "moby-r842": {
    wheels: ["all"],
    features: [
      f("Traction and grip", "The semi-open shoulder gives more traction and grip."),
      f("Longer tire life", "An improved wear-resistant compound extends service life."),
    ],
  },
  "moby-r842e": {
    wheels: ["all"],
    features: [
      f("Traction and grip", "Zigzag grooves give more grip on mixed roads."),
      f("Longer tire life", "A wear-resistant compound extends service life."),
    ],
  },
  "moby-r842x": {
    wheels: ["all"],
    features: [
      f("Impact resistance", "High-tensile steel wires resist impacts and punctures."),
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
    ],
  },
  "moby-r877": {
    wheels: ["all"],
    features: [
      f("Longer tire life", "The closed shoulder reduces uneven wear, and the self-cleaning design resists punctures."),
      f("Heat dissipation", "Cooling slots on the shoulder release heat faster."),
      f("Heavy loading", "A reinforced nylon chafer supports higher loading capacity."),
    ],
  },
  "tiger-am": {
    wheels: ["all"],
    features: [
      f("Heavy loading", "A double-layer nylon chafer supports higher loading capacity."),
      f("Impact resistance", "An improved wear-resistant compound resists impacts."),
      f("Fewer failures", "U-shaped grooves help avoid groove cracking."),
    ],
  },
  "tiger-dm": {
    wheels: ["drive"],
    features: [
      f("Heavy loading", "A double-layer nylon chafer supports higher loading capacity."),
      f("Longer tire life", "A deep 16.5 mm tread brings better wear resistance."),
      f("Traction and grip", "Streamlined grooves give more traction and grip."),
    ],
  },

  // ---------- On road ----------
  "folo-r109": {
    wheels: ["steer"],
    features: [
      f("Loading capacity", "High-tensile steel wires support loading."),
      f("Comfort and stability", "Longitudinal grooves absorb vibration and improve handling."),
      f("Longer tire life", "An improved wear-resistant compound extends service life."),
    ],
  },
  "am4s-r608": {
    wheels: ["drive"],
    features: [
      f("Heat dissipation", "The cooling groove design releases heat faster."),
      f("Longer tire life", "A wide footprint design brings better wear resistance."),
    ],
  },
  "am4s-r708": {
    wheels: ["drive"],
    features: [
      f("Longer tire life", "A wide 270 mm contact patch extends service life."),
      f("Fuel efficiency", "The anti-deformation crown reduces rolling resistance."),
    ],
  },
  "am4s-h606": {
    wheels: ["drive"],
    features: [
      f("Long mileage", "A 270 mm wide tread and strong casing keep the fleet on the road longer."),
      f("Heavy loading", "The 22PR rating gives load capacity, stability and impact resistance."),
      f("Heat control", "A heat-resistant compound reduces heat build-up and downtime."),
      f("Even wear", "The optimised footprint lowers cost per kilometre."),
    ],
  },
  "folo-r129": {
    wheels: ["steer", "trailer"],
    features: [
      f("Longer tire life", "A reinforced carcass extends service life."),
      f("Loading capacity", "A reinforced bead filler supports loading."),
      f("Fuel efficiency", "The four-groove tread helps save fuel."),
    ],
  },
  "folo-r199-plus": {
    wheels: ["steer", "trailer"],
    features: [
      f("Heat dissipation", "The cooling groove design releases heat faster."),
      f("Longer tire life", "A wear-resistant compound brings better wear resistance."),
      f("Self-cleaning tread", "Ejects stones and mud efficiently."),
    ],
  },
  "folo-r107": {
    wheels: ["steer", "trailer"],
    features: [
      f("Long mileage", "A wider tread gives more ground contact and longer life."),
      f("Safety and stability", "A high ply rating gives strong impact resistance."),
      f("Heat control", "A heat-resistant compound lowers heat build-up and failure risk."),
      f("Even wear", "The optimised footprint gives longer, more balanced performance."),
    ],
  },
};
