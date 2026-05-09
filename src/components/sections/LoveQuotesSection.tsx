"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Sparkles, Star, Sun, Moon } from "lucide-react";

const quotes = [
  {
    text: "Gabrielly, desde que você entrou na minha vida, tudo ganhou mais cor. Você é a luz que ilumina os meus dias mais cinzentos.",
    icon: Sun,
  },
  {
    text: "Você é a pessoa que me faz acreditar que o amor não é apenas um sentimento, mas uma escolha que eu faço todos os dias.",
    icon: Heart,
  },
  {
    text: "Quero fazer você sorrir todos os dias, do jeitinho que você merece. Seu sorriso é o meu lugar favorito no mundo.",
    icon: Sparkles,
  },
  {
    text: "Cada segundo ao seu lado é um presente que eu nunca quero deixar de receber. Você torna o ordinário extraordinário.",
    icon: Star,
  },
  {
    text: "Meu maior sonho não é perfeito, mas é completo — porque inclui você em cada página, em cada capítulo, em toda a história.",
    icon: Moon,
  },
  {
    text: "Eu te amo não pelo que você é, mas pelo que eu sou quando estou com você. Você me faz querer ser a melhor versão de mim mesmo.",
    icon: Heart,
  },
];

export default function LoveQuotesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 md:py-32 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-accent-gold tracking-[0.3em] uppercase text-sm mb-4">
            O que sinto por você
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground px-2">
            Declarações do Meu Coração
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {quotes.map((quote, index) => {
            const Icon = quote.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + index * 0.15,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-rose/5 to-accent-gold/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-6 md:p-8 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-sm hover:border-accent-rose/20 transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-rose/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-accent-rose" />
                    </div>
                    <p className="text-base md:text-lg leading-relaxed text-foreground/80 font-light">
                      {quote.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
