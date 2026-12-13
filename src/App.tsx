import { Navbar } from './components/Navbar';
import { HeroDemoSection } from './components/HeroDemoSection';
import { PainVsSolutionSection } from './components/PainVsSolutionSection';
import { AiAssistantSection } from './components/AiAssistantSection';
import { RoiCalculatorSection } from './components/RoiCalculatorSection';
import { FeaturesGridSection } from './components/FeaturesGridSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqAndFooter } from './components/FaqAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroDemoSection />
        <PainVsSolutionSection />
        <AiAssistantSection />
        <RoiCalculatorSection />
        <FeaturesGridSection />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <FaqAndFooter />
    </div>
  );
}
