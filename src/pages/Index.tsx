import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LockScreen from "@/components/LockScreen";
import FloatingHearts from "@/components/FloatingHearts";
import RelationshipCounter from "@/components/RelationshipCounter";
import MoonSection from "@/components/MoonSection";
import FlowerConfetti from "@/components/FlowerConfetti";
import WhatIMiss from "@/components/WhatIMiss";
import ScratchCard from "@/components/ScratchCard";
import SpinWheel from "@/components/SpinWheel";
import LoveLetter from "@/components/LoveLetter";
import Footer from "@/components/Footer";

const Index = () => {
  const [isLocked, setIsLocked] = useState(true);

  const handleUnlock = () => {
    setIsLocked(false);
    document.body.classList.remove("no-scroll");
  };

  // Lock body scroll when lock screen is active
  if (isLocked && typeof document !== "undefined") {
    document.body.classList.add("no-scroll");
  }

  return (
    <>
      {/* SEO Meta Tags */}
      <title>A Special Surprise for You 💕</title>
      <meta name="description" content="A romantic New Year surprise from my heart to yours. Every second with you is a treasure." />

      {/* Lock Screen Overlay */}
      <AnimatePresence>
        {isLocked && <LockScreen onUnlock={handleUnlock} />}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLocked ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={isLocked ? "hidden" : ""}
      >
        {/* Persistent Floating Hearts Background */}
        <FloatingHearts />

        {/* Main Sections */}
        <main className="relative z-10">
          {/* Hero Section with Relationship Counter */}
          <RelationshipCounter />

          {/* Moon Phases Section */}
          <MoonSection />

          {/* Flower Confetti Trigger */}
          <FlowerConfetti />

          {/* What I Miss About You Section */}
          <WhatIMiss />

          {/* Scratch Card Section */}
          <ScratchCard />

          {/* Spin the Wheel Section */}
          <SpinWheel />

          {/* Love Letter Section */}
          <LoveLetter />

          {/* Footer */}
          <Footer />
        </main>
      </motion.div>
    </>
  );
};

export default Index;
