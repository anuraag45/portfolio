export const policies = [
  ["Evidence", 226],
  ["Learned", 226],
  ["First listed", 159],
] as const;

// Draw all outcomes with two compound paths instead of 480 SVG elements.
export function outcomePaths(total: number) {
  let solved = "";
  let missed = "";
  for (let i = 0; i < 240; i++) {
    const x = (i % 30) * 16;
    const y = Math.floor(i / 30) * 20;
    if (i < total) {
      solved += `M${x + 2} ${y + 2}h9q1 0 1 1v13q0 1-1 1h-9q-1 0-1-1v-13q0-1 1-1z`;
    } else {
      missed += `M${x + 2} ${y + 4}l9 11m0-11l-9 11`;
    }
  }
  return { solved, missed };
}

export const notes = [
  "Use calibration results for each layout.",
  "Use a decision tree trained for each tool.",
  "Choose the first option after shuffling.",
];
