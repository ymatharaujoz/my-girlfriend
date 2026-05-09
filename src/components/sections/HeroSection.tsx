"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent-rose/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-8"
        >
          <Heart className="w-12 h-12 md:w-16 md:h-16 text-accent-rose fill-accent-rose/30" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-accent-rose tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-sm mb-4 md:mb-6 font-[var(--font-inter)]"
        >
          Para alguém muito especial
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-[var(--font-playfair)] text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-accent-rose via-accent-gold to-accent-rose bg-clip-text text-transparent mb-6 md:mb-8"
        >
          Gabrielly
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-xl md:text-2xl text-foreground/70 max-w-2xl leading-relaxed font-light px-4"
        >
          Este é um espaço que criei para dizer o que as palavras às vezes não conseguem expressar sozinhas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-10 md:mt-16"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-sm text-foreground/40 tracking-wider">Continue descendo</span>
            <div className="w-px h-12 bg-gradient-to-b from-accent-rose/50 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
