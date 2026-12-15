// Cursor bubble shown when hovering a project card: the proof or outcome the
// card caption doesn't already say, plus a nudge to open the case study.
export const HOVER_LABELS: Record<string, string> = {
  // Patents
  'AIMS': 'Reviewed by the US Department of Defense · View →',
  'SHIP': 'US patent granted, 2026 · View →',
  'Compact Rapid Sanitation Device': 'Patent filed · details coming soon',
  // Builds
  'Echo': 'Funded by LvlUp Ventures · View →',
  'Aeris': '$25K patent grant · View →',
  'Promptly': '1st place, AI4Good Hackathon · View →',
  'Wave': 'Georgia Tech GLAMOR Lab research · View →',
  'Claude9': 'Funded, Mosaic Case Competition · View →',
  'Drone Defense': 'Conrad Innovator · View →',
  'XR Fitness Trainer': 'View case study →',
  'Restart': 'Featured in Frisco Style · View →',
  'HaptiQ': '$15K USC OORI grant · View →',
  // More work
  'Does Scrolling Tell the Whole Story?': '34% better than baseline · View →',
  'Halo': 'View case study →',
  'Rewind': '1st place · View →',
  'Sustainable Innovative House': 'View case study →',
  '17 Degrees': 'Thousands of sales, started at 11 · View →',
};

export function hoverLabel(title: string): string | undefined {
  return HOVER_LABELS[title.trim()];
}
