import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Drone Defense · Autonomous Public-Safety Drones · Rania Khan',
  description: 'Drone Defense is a patent-published drone security system for schools and public spaces: AI firearm detection, instant alerts and non-lethal response.',
  alternates: { canonical: '/dronedefense' },
};

export default function DroneDefensePage() {
  return (
    <iframe
      src="/dronedefense-site/index.html"
      title="Drone Defense — Autonomous Public-Safety Drones"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#fff', zIndex: 1 }}
    />
  );
}
