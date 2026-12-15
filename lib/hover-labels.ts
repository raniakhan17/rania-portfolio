// One-line highlights shown in the cursor bubble when hovering a project card.
export const HOVER_LABELS: Record<string, string> = {
  // Patents
  'AIMS': 'Patent published: Armed Intrusion Management System',
  'SHIP': 'Patent granted: Safety Helmet Injury Protection system',
  'Compact Rapid Sanitation Device': 'Patent filed: details coming soon',
  // Builds
  'Echo': 'EMG wearable that turns sign language into speech',
  'Aeris': 'Low-cost e-nose for early Parkinson’s screening',
  'Promptly': '1st place AI4Good: clearer, leaner AI prompts',
  'Wave': 'Lip-reading + voice cloning for laryngectomy patients',
  'Claude9': 'Funded: launch layer for enterprise AI products',
  'Drone Defense': 'Conrad Innovator: real-time public safety system',
  'XR Fitness Trainer': 'AR fitness coach with real-time feedback',
  'Restart': 'Nonprofit: laptops for underserved students',
  'HaptiQ': '$15K grant: haptic cues for Parkinson’s freezing',
  // More work
  'Does Scrolling Tell the Whole Story?': 'ML study: social media habits vs. GPA',
  'Halo': 'AI ear cuff for in-the-moment cognitive support',
  'Rewind': '1st place: community-driven film discovery',
  'Sustainable Innovative House': 'Modular, sustainable housing for refugees',
  '17 Degrees': 'My first business, launched at 11',
};

export function hoverLabel(title: string): string | undefined {
  return HOVER_LABELS[title.trim()];
}
