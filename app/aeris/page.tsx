import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aeris · Early Parkinson’s Screening · Rania Khan',
  description: 'Aeris is a low-cost e-nose that analyzes sebum-derived VOC patterns with machine learning to screen for early Parkinson’s.',
  alternates: { canonical: '/aeris' },
};

export default function AerisPage() {
  return (
    <iframe
      src="https://aeris-web-seven.vercel.app/"
      title="Aeris — Early Parkinson’s Screening"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#fff', zIndex: 1 }}
    />
  );
}
