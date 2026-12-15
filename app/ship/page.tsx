import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SHIP · Helmet-Integrated Impact Detection · Rania Khan',
  description: 'SHIP is a helmet with a patented sensor system built in, comparing outer and inner forces to score impact risk and track cumulative exposure.',
  alternates: { canonical: '/ship' },
};

export default function ShipPage() {
  return (
    <iframe
      src="/ship-site/index.html"
      title="SHIP — Helmet-Integrated Impact Detection"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#fff', zIndex: 1 }}
    />
  );
}
