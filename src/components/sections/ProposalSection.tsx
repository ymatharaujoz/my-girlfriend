"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export default function ProposalSection() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [swapButtons, setSwapButtons] = useState(false);
  const sectionRef = useRef(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const getRandomPosition = useCallback(() => {
    if (!buttonsRef.current) return { x: 0, y: 0 };
    const rect = buttonsRef.current.getBoundingClientRect();
    const maxX = rect.width / 2 - 80;
    const maxY = rect.height / 2 - 40;
    return {
      x: (Math.random() - 0.5) * maxX * 2,
      y: (Math.random() - 0.5) * maxY * 2,
    };
  }, []);

  const handleNoHover = useCallback(() => {
    setNoButtonPos(getRandomPosition());
  }, [getRandomPosition]);

  const handleNoTouch = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      setNoButtonPos(getRandomPosition());
    },
    [getRandomPosition]
  );

  const handleDragNo = useCallback(
    (_: unknown, info: { point: { x: number; y: number } }) => {
      if (!buttonsRef.current) return;
      const rect = buttonsRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = info.point.x - centerX;
      const dy = info.point.y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 60) {
        setSwapButtons(true);
        setTimeout(() => setSwapButtons(false), 300);
      }
    },
    []
  );

  const handleDragEndNo = useCallback(() => {
    setSwapButtons(true);
    setTimeout(() => {
      setSwapButtons(false);
      setNoButtonPos({ x: 0, y: 0 });
    }, 200);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonsRef.current) return;
      const noButton = buttonsRef.current.querySelector("[data-no-button]") as HTMLElement;
      if (!noButton) return;

      const rect = noButton.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      if (distance < 120 && distance > 40) {
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const pushDistance = 160 - distance;
        const newX = noButtonPos.x - Math.cos(angle) * pushDistance;
        const newY = noButtonPos.y - Math.sin(angle) * pushDistance;
        setNoButtonPos({ x: newX, y: newY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [noButtonPos]);

  if (accepted) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
            className="inline-block mb-8"
          >
            <Heart className="w-16 h-16 md:w-24 md:h-24 text-accent-rose fill-accent-rose" />
          </motion.div>
          <h2 className="font-[var(--font-playfair)] text-4xl sm:text-5xl md:text-7xl font-bold text-accent-rose mb-6">
            Eu sabia!
          </h2>
          <p className="text-lg sm:text-2xl text-foreground/80 max-w-xl mx-auto leading-relaxed px-4">
            Você acabou de fazer a pessoa mais feliz do mundo. Te amo, Gabrielly!
          </p>
          <div className="mt-12 flex justify-center gap-4">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <Sparkles className="w-6 h-6 text-accent-gold" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 py-16 md:py-20"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent-rose/10 mb-6 md:mb-8">
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-accent-rose" />
          </div>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 md:mb-8 px-2">
            Quer namorar comigo?
          </h2>
          <p className="text-base md:text-xl text-foreground/60 max-w-xl mx-auto leading-relaxed px-4">
            Depois de tudo que compartilhamos, uma pergunta simples resume o que eu sinto: quero você para sempre.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          ref={buttonsRef}
          className="relative flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 min-h-[140px] sm:min-h-[160px]"
        >
          <AnimatePresence mode="popLayout">
            {swapButtons ? (
              <>
                <motion.button
                  key="no-swap"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium bg-gradient-to-r from-accent-rose to-accent-rose-dark text-background transition-transform hover:scale-105 shadow-lg shadow-accent-rose/20"
                  onClick={() => setAccepted(true)}
                >
                  Sim
                </motion.button>
                <motion.button
                  key="yes-swap"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium border border-white/20 text-foreground/60"
                >
                  Não
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  key="yes"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium bg-gradient-to-r from-accent-rose to-accent-rose-dark text-background shadow-lg shadow-accent-rose/20 transition-all"
                  onClick={() => setAccepted(true)}
                >
                  Sim
                </motion.button>

                <motion.button
                  key="no"
                  data-no-button
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    x: noButtonPos.x,
                    y: noButtonPos.y,
                  }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  drag
                  dragConstraints={buttonsRef}
                  onDrag={handleDragNo}
                  onDragEnd={handleDragEndNo}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoTouch}
                  className="px-8 sm:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium border border-white/20 text-foreground/60 cursor-not-allowed select-none touch-none"
                >
                  Não
                </motion.button>
              </>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
