import { Hero } from '@/components/Hero';
import { PortfolioTabs } from '@/components/PortfolioTabs';
import { CursorBubble } from '@/components/CursorBubble';

export default function Home() {
  return (
    <main className="page">
      <Hero />
      <PortfolioTabs />
      <CursorBubble />
    </main>
  );
}
