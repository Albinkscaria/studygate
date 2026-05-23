export const universities = [
  { name: "TU Munich", short: "TUM", rank: "#37 QS", city: "Munich", programs: "580+" },
  { name: "LMU Munich", short: "LMU", rank: "#54 QS", city: "Munich", programs: "460+" },
  { name: "Heidelberg", short: "UHD", rank: "#87 QS", city: "Heidelberg", programs: "320+" },
  { name: "RWTH Aachen", short: "RWTH", rank: "#106 QS", city: "Aachen", programs: "410+" },
  { name: "FU Berlin", short: "FUB", rank: "#98 QS", city: "Berlin", programs: "350+" },
  { name: "TU Berlin", short: "TUB", rank: "#154 QS", city: "Berlin", programs: "290+" },
  { name: "Uni Hamburg", short: "UHH", rank: "#179 QS", city: "Hamburg", programs: "270+" },
  { name: "Uni Stuttgart", short: "USTT", rank: "#201 QS", city: "Stuttgart", programs: "240+" },
  { name: "TU Dresden", short: "TUD", rank: "#224 QS", city: "Dresden", programs: "260+" },
  { name: "Uni Mannheim", short: "UMA", rank: "#251 QS", city: "Mannheim", programs: "180+" },
  { name: "Uni Cologne", short: "UKK", rank: "#271 QS", city: "Cologne", programs: "300+" },
  { name: "Uni Frankfurt", short: "GUF", rank: "#301 QS", city: "Frankfurt", programs: "280+" },
];

// Approximate marker positions on a simplified map (percent-based)
export const cityPositions: Record<string, { x: number; y: number }> = {
  Berlin: { x: 72, y: 18 },
  Hamburg: { x: 64, y: 8 },
  Dresden: { x: 76, y: 36 },
  Frankfurt: { x: 48, y: 44 },
  Mannheim: { x: 48, y: 50 },
  Heidelberg: { x: 46, y: 52 },
  Cologne: { x: 40, y: 36 },
  Aachen: { x: 33, y: 36 },
  Munich: { x: 60, y: 68 },
  Stuttgart: { x: 54, y: 62 },
};
