import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LockScreen from "@/components/LockScreen";
import Starfield from "@/components/Starfield";
import HeroBanner from "@/components/HeroBanner";
import Constellation from "@/components/Constellation";
import CelebrationBurst from "@/components/CelebrationBurst";
import ReasonsILoveYou from "@/components/ReasonsILoveYou";
import GiftReveal from "@/components/GiftReveal";
import CosmicWheel from "@/components/CosmicWheel";
import CosmicLetter from "@/components/CosmicLetter";
import CosmicFooter from "@/components/CosmicFooter";

const Index = () => {
  const [isLocked, setIsLocked] = useState(true);

  const handleUnlock = () => {
    setIsLocked(false);
    document.body.classList.remove("no-scroll");
  };

  if (isLocked && typeof document !== "undefined") {
    document.body.classList.add("no-scroll");
  }

  return (
    <>
      <title>Happy 1st Anniversary! 💕🌹</title>
      <meta name="description" content="365 days of love — a rose-garden surprise celebrating our beautiful year together." />

      <AnimatePresence>
        {isLocked && <LockScreen onUnlock={handleUnlock} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLocked ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={isLocked ? "hidden" : ""}
      >
        <Starfield />
        <main className="relative z-10">
          <HeroBanner />
          <Constellation />
          <CelebrationBurst />
          <ReasonsILoveYou />
          <GiftReveal />
          <CosmicWheel />
          <CosmicLetter />
          <CosmicFooter />
        </main>
      </motion.div>
    </>
  );
};

export default Index;
