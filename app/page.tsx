import { HeroSection } from '@/components/home/HeroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { StatsBar } from '@/components/home/StatsBar';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatsBar />
      <CategoryGrid />
    </div>
  );
}
