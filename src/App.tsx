/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TargetRoutesSection } from './components/TargetRoutesSection';
import { ReservationDemoSection } from './components/ReservationDemoSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ContactFooter } from './components/ContactFooter';
import { TARGET_CORRIDORS } from './data/goswiftData';

export default function App() {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(TARGET_CORRIDORS[0].id);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <TargetRoutesSection
          selectedRouteId={selectedRouteId}
          onSelectRouteForDemo={setSelectedRouteId}
        />
        <ReservationDemoSection
          selectedRouteId={selectedRouteId}
          onRouteChange={setSelectedRouteId}
        />
        <BenefitsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
