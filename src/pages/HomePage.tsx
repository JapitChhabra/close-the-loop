import { HeroSolutionVisualizer } from '../components/HeroSolutionVisualizer';
import { SetupTimeline } from '../components/SetupTimeline';
import { CohortFlowDiagram } from '../components/CohortFlowDiagram';
import { CategoryChart } from '../components/CategoryChart';
import { OutcomeWaffleChart } from '../components/OutcomeWaffleChart';
import { ManualReviewSection } from '../components/ManualReviewSection';
import { FindingsSection } from '../components/FindingsSection';

export function HomePage() {
  return (
    <main className="bg-white text-zinc-950">
      <HeroSolutionVisualizer />
      <SetupTimeline />
      <CohortFlowDiagram />
      <CategoryChart />
      <OutcomeWaffleChart />
      <ManualReviewSection />
      <FindingsSection />
    </main>
  );
}
