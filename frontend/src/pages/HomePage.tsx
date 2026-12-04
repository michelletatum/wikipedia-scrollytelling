import HeroSection from
"../components/sections/HeroSection";

import DataSection from
"../components/sections/DataSection";

import MethodsSection from
"../components/sections/MethodsSection";

import ResultsSection from
"../components/sections/ResultsSection";

import BertopicSection from
"../components/sections/BertopicSection";

import ValidationSection from
"../components/sections/ValidationSection";

import MapSection from
"../components/sections/MapSection";


export default function HomePage() {

  return (
    <div>

      <HeroSection />

      <DataSection />

      <MethodsSection />

      <ResultsSection />

      <BertopicSection />

<div className="col-span-full">
      <ValidationSection />
</div>
      <MapSection />

    </div>
  );
}