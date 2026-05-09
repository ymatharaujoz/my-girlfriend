"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Film, ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  {
    src: "/videos/WhatsApp Video 2026-05-09 at 1.15.17 AM.mp4",
    label: "Momento 1",
  },
  {
    src: "/videos/WhatsApp Video 2026-05-09 at 1.15.20 AM.mp4",
    label: "Momento 2",
  },
  {
    src: "/videos/WhatsApp Video 2026-05-09 at 1.15.22 AM.mp4",
    label: "Momento 3",
  },
  {
    src: "/videos/WhatsApp Video 2026-05-09 at 1.15.23 AM.mp4",
    label: "Momento 4",
  },
];

const GAP = 24;

export default function MemoriesSection() {
  const ref = useRef(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(260);

  useEffect(() => {
    const updateWidth = () => {
      setCardWidth(window.innerWidth < 640 ? 260 : 320);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const totalWidth = videos.length * (cardWidth + GAP) - GAP;

  useEffect(() => {
    const updateConstraints = () => {
      if (carouselRef.current) {
        const containerWidth = carouselRef.current.offsetWidth;
        const maxDrag = Math.max(0, totalWidth - containerWidth);
        setConstraints({ left: -maxDrag, right: 0 });
      }
    };
    updateConstraints();
    window.addEventListener("resize", updateConstraints);
    return () => window.removeEventListener("resize", updateConstraints);
  }, [totalWidth]);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    const containerWidth = carouselRef.current?.offsetWidth || 0;
    const visibleCards = Math.max(1, Math.floor(containerWidth / (cardWidth + GAP)));
    const maxIndex = Math.max(0, videos.length - visibleCards);

    let newIndex = activeIndex;
    if (info.offset.x < -50) {
      newIndex = Math.min(maxIndex, activeIndex + 1);
    } else if (info.offset.x > 50) {
      newIndex = Math.max(0, activeIndex - 1);
    }
    setActiveIndex(newIndex);
    x.set(-newIndex * (cardWidth + GAP));
  };

  const goTo = (dir: -1 | 1) => {
    const containerWidth = carouselRef.current?.offsetWidth || 0;
    const visibleCards = Math.max(1, Math.floor(containerWidth / (cardWidth + GAP)));
    const maxIndex = Math.max(0, videos.length - visibleCards);
    const newIndex = Math.max(0, Math.min(maxIndex, activeIndex + dir));
    setActiveIndex(newIndex);
    x.set(-newIndex * (cardWidth + GAP));
  };

  return (
    <section className="relative py-20 md:py-32 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent-gold/10 mb-4 md:mb-6">
            <Film className="w-6 h-6 md:w-8 md:h-8 text-accent-gold" />
          </div>
          <p className="text-accent-gold tracking-[0.3em] uppercase text-sm mb-4">
            Nossas memórias
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground px-2">
            Momentos Que Guardo Comigo
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div
            ref={carouselRef}
            className="overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <motion.div
              drag="x"
              dragConstraints={constraints}
              dragElastic={0.1}
              onDragEnd={handleDragEnd}
              style={{ x: springX }}
              className="flex gap-6 py-4 select-none"
            >
              {videos.map((video, index) => (
                <motion.div
                  key={video.src}
                  className="flex-shrink-0 group"
                  style={{ width: cardWidth }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  <div className="relative rounded-2xl overflow-hidden border border-white/5 bg-surface hover:border-accent-rose/20 transition-all duration-500">
                    <div className="aspect-[9/16] bg-black">
                      <video
                        src={video.src}
                        controls
                        playsInline
                        muted
                        loop
                        className="w-full h-full object-cover"
                        preload="metadata"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <p className="text-sm font-medium text-white">{video.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => goTo(-1)}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {videos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveIndex(i);
                    x.set(-i * (cardWidth + GAP));
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-6 bg-accent-rose"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Ir para slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(1)}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              aria-label="Próximo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-foreground/30 mt-4">
            Arraste para o lado para ver mais
          </p>
        </motion.div>
      </div>
    </section>
  );
}
