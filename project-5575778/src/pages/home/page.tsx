import { useState } from 'react';
import HeroSection from './components/HeroSection';
import AgentsSection from './components/AgentsSection';
import SimulatorSection from './components/SimulatorSection';
import PricingSection from './components/PricingSection';
import IndustrySection from './components/IndustrySection';
import SecuritySection from './components/SecuritySection';
import WhyLeadsiaSection from './components/WhyLeadsiaSection';
import MiraSection from './components/MiraSection';
import Footer from './components/Footer';
import VoiceModal from './components/VoiceModal';
import SimulatorModal from './components/SimulatorModal';

export default function HomePage() {
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection 
        onVoiceClick={() => setIsVoiceModalOpen(true)}
        onSimulatorClick={() => setIsSimulatorModalOpen(true)}
      />
      <WhyLeadsiaSection />
      <AgentsSection />
      <SimulatorSection 
        onOpenModal={() => setIsSimulatorModalOpen(true)}
        onVoiceClick={() => setIsVoiceModalOpen(true)}
      />
      <IndustrySection />
      <PricingSection />
      <MiraSection />
      <SecuritySection />
      <Footer />
      
      <VoiceModal 
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
      />
      
      <SimulatorModal 
        isOpen={isSimulatorModalOpen}
        onClose={() => setIsSimulatorModalOpen(false)}
      />
    </div>
  );
}
