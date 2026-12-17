// Twin Lanterns — scene catalogue. Coordinates are normalised inside one picture
// panel (0..1 across, 0..1 down); r is the forgiving click radius in panel units.
export const SCENES = [
  {
    id: "harbor", name: "Harbor Dawn", place: "Lantern Quay, first light",
    hint: "Sails, stripes and one sleepy window.",
    diffs: [
      { x: 0.82, y: 0.42, r: 0.075, label: "The lighthouse lost a red stripe" },
      { x: 0.30, y: 0.60, r: 0.085, label: "The little sail changed colour" },
      { x: 0.55, y: 0.17, r: 0.070, label: "An extra gull joined the sky" },
      { x: 0.12, y: 0.48, r: 0.065, label: "One cottage window woke up" },
      { x: 0.86, y: 0.10, r: 0.065, label: "The harbour flag turned teal" },
      { x: 0.68, y: 0.86, r: 0.070, label: "A star was chalked on the crate" },
      { x: 0.45, y: 0.84, r: 0.070, label: "The buoy swapped its paint" },
    ],
  },
  {
    id: "market", name: "Night Market", place: "Mothwing Lane, after rain",
    hint: "Lanterns lie politely. Cats do not.",
    diffs: [
      { x: 0.18, y: 0.22, r: 0.070, label: "A lantern blushed pink" },
      { x: 0.78, y: 0.82, r: 0.075, label: "A cat appeared by the baskets" },
      { x: 0.52, y: 0.50, r: 0.080, label: "The awning grew a gold stripe" },
      { x: 0.75, y: 0.71, r: 0.070, label: "One spice jar vanished" },
      { x: 0.88, y: 0.14, r: 0.070, label: "The moon took a bite" },
      { x: 0.30, y: 0.55, r: 0.065, label: "The sign traded star for crescent" },
      { x: 0.60, y: 0.18, r: 0.070, label: "A bunting flag went missing" },
    ],
  },
  {
    id: "observatory", name: "Observatory Garden", place: "Comet Hill, blue hour",
    hint: "Count the stars, then doubt them.",
    diffs: [
      { x: 0.62, y: 0.42, r: 0.085, label: "The telescope turned brass" },
      { x: 0.20, y: 0.35, r: 0.070, label: "An owl settled in the pine" },
      { x: 0.35, y: 0.84, r: 0.075, label: "The flower bed changed its mind" },
      { x: 0.85, y: 0.18, r: 0.070, label: "Three stars formed a triangle" },
      { x: 0.48, y: 0.28, r: 0.065, label: "The dome window lit up" },
      { x: 0.70, y: 0.78, r: 0.070, label: "A book was left on the bench" },
      { x: 0.12, y: 0.16, r: 0.075, label: "The small planet grew a ring" },
    ],
  },
  {
    id: "bakery", name: "Bakery Tram Stop", place: "Crumb Street, Sunday",
    hint: "Warm bread, cold clock, one balloon.",
    diffs: [
      { x: 0.50, y: 0.62, r: 0.090, label: "The tram stripe turned plum" },
      { x: 0.18, y: 0.49, r: 0.080, label: "The bakery awning lost its dots" },
      { x: 0.82, y: 0.24, r: 0.070, label: "The clock jumped an hour" },
      { x: 0.72, y: 0.84, r: 0.075, label: "A dog arrived for breakfast" },
      { x: 0.30, y: 0.16, r: 0.075, label: "Chimney smoke curled the other way" },
      { x: 0.18, y: 0.62, r: 0.070, label: "The window cake gained a tier" },
      { x: 0.88, y: 0.48, r: 0.070, label: "A balloon escaped upward" },
    ],
  },
];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
