// Language-independent facts. Translatable copy lives in src/i18n/*.json.
export const profile = {
  name: 'Marjan Najafi Dehkordi',
  shortName: 'Marjan Najafi',
  monogram: 'MN',
};

// Figma links. Every file has to stay on "Anyone with the link can view".
// Prototypes open with the flow list visible, so visitors can switch flows.
const proto = (key: string, name: string, node: string, page: string) =>
  `https://www.figma.com/proto/${key}/${name}?node-id=${node}&starting-point-node-id=${node.replace('-', '%3A')}&page-id=${page.replace('-', '%3A')}&scaling=scale-down&show-proto-sidebar=1`;

const TEBETO = 'uhbUNrZsGehHWuPvrALoX5';
const PLANKLAR = 'c88SQQHWysxtg976cCxTjs';
export const figma = {
  tebeto: {
    prototype: proto(TEBETO, 'Tebeto', '110-11422', '1-5'),
    file: `https://www.figma.com/design/${TEBETO}/Tebeto?node-id=110-11422`,
  },
  planklar: {
    // every flow of the hi-fi prototype
    flows: {
      cover: proto(PLANKLAR, 'Planklar', '52-287', '52-286'),
      take: proto(PLANKLAR, 'Planklar', '55-629', '52-286'),
      roster: proto(PLANKLAR, 'Planklar', '56-1061', '52-286'),
      hours: proto(PLANKLAR, 'Planklar', '56-947', '52-286'),
      confirm: proto(PLANKLAR, 'Planklar', '60-2416', '52-286'),
      decide: proto(PLANKLAR, 'Planklar', '57-1030', '52-286'),
      change: proto(PLANKLAR, 'Planklar', '110-2465', '52-286'),
      plan: proto(PLANKLAR, 'Planklar', '129-3198', '52-286'),
      history: proto(PLANKLAR, 'Planklar', '132-3309', '52-286'),
    },
    files: {
      file: `https://www.figma.com/design/${PLANKLAR}/Planklar?node-id=52-286`,
      details: `https://www.figma.com/design/${PLANKLAR}/Planklar?node-id=88-160`,
      system: `https://www.figma.com/design/${PLANKLAR}/Planklar?node-id=49-160`,
      wireframes: proto(PLANKLAR, 'Planklar', '37-547', '34-160'),
      board: 'https://www.figma.com/board/frIaCDLuvqMEejxLA69Hjo/Planklar',
      handoff: `https://www.figma.com/design/${PLANKLAR}/Planklar?node-id=121-1746`,
    },
  },
};

// Planklar affinity map: sticky notes per theme, in the order of the lang files.
export const affinity = [
  { staff: 4, manager: 3, note: 0 },
  { staff: 4, manager: 1, note: 0 },
  { staff: 2, manager: 4, note: 0 },
  { staff: 4, manager: 1, note: 0 },
  { staff: 5, manager: 3, note: 0 },
  { staff: 4, manager: 1, note: 0 },
  { staff: 2, manager: 2, note: 0 },
  { staff: 4, manager: 2, note: 2 },
  { staff: 0, manager: 6, note: 0 },
];

export const planklarColors = [
  { key: 'violet', hex: '#4B2FE0', ink: '#ffffff' },
  { key: 'lime', hex: '#D4F55A', ink: '#14121f' },
  { key: 'ink', hex: '#14121F', ink: '#ffffff' },
  { key: 'soft', hex: '#F3F1FD', ink: '#14121f' },
] as const;

// Survey results (percent of respondents), in the order of the lang-file labels.
export const survey = [
  [51, 21, 21, 7, 0],
  [25, 21, 19, 3, 11, 21, 12],
  [11, 21, 11, 6, 5, 9],
  [22, 19, 28, 17, 14],
];

// Competitor benchmark, one row per feature label in the lang files.
// `null` hides the column until the data is filled in.
export const benchmark: { name: string; values: boolean[] | null }[] = [
  { name: 'Paziresh24', values: [true, true, true, true, true, true, false, true, true, true, true, false, true] },
  { name: 'DrDr', values: null },
  { name: 'Doctoreto', values: [true, true, true, true, true, true, true, true, true, true, true, true, false] },
];

// Hi-fi screens: drop exports into src/assets/tebeto/screens/ (png, jpg or webp).
// Files listed here come first, in this order; any others follow alphabetically.
export const screenOrder = ['schedule', 'home', 'tebot-chat'];

export const styleGuide = {
  colors: [
    { key: 'primary', hex: '#144EDE' },
    { key: 'secondary', hex: '#2A94E0' },
    { key: 'text', hex: '#575757' },
    { key: 'success', hex: '#43A047' },
  ],
  type: [
    { name: 'Heading 1', size: 20, weight: 400, label: 'Regular' },
    { name: 'Heading 2', size: 16, weight: 400, label: 'Regular' },
    { name: 'Heading 3', size: 16, weight: 600, label: 'Semibold' },
    { name: 'Heading 4', size: 16, weight: 700, label: 'Bold' },
    { name: 'Body', size: 13, weight: 500, label: 'Medium' },
    { name: 'Body', size: 12, weight: 400, label: 'Regular' },
  ],
};
