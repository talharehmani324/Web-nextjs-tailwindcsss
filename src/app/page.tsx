"use client"


import Header from "@/components/shared/molecules/Header"
import HeroComponent from "@/components/shared/molecules/HeroComponent";
import MegaMenu from "@/components/shared/molecules/MegaMenu";
import NewsLetterSection from "@/components/shared/molecules/NewsLetterSection";
import SecurityCoverageSection from "@/components/shared/molecules/SecurityCoverageSection";
import DiscoverCoreSection from "@/components/shared/molecules/DiscoverCoreSection";
import DemoSection from "@/components/shared/molecules/DemoSection";


const App = () => {
  return (
    <main className="h-full w-full bg-[#F3F3F7]">
      <Header />
      <HeroComponent />
      <SecurityCoverageSection />
      <DiscoverCoreSection />
      <DemoSection />
      <NewsLetterSection />
    </main>
  )
}

export default App
