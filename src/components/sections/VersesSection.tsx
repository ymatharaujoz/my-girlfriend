"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Quote } from "lucide-react";

const verses = [
  {
    text: "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. Não maltrata, não procura seus próprios interesses, não se ira facilmente, não guarda rancor. O amor não se alegra com a injustiça, mas se alegra com a verdade. Tudo sofre, tudo crê, tudo espera, tudo suporta. O amor nunca acaba.",
    reference: "1 Coríntios 13:4-8",
  },
  {
    text: "No amor não há medo; antes, o perfeito amor lança fora o medo. Pois o medo implica castigo. O que teme não está aperfeiçoado no amor. Nós amamos porque ele nos amou primeiro.",
    reference: "1 João 4:18-19",
  },
  {
    text: "Melhor é serem dois do que um, porque têm melhor paga do seu trabalho. Se um cair, o outro levanta o seu companheiro; mas ai do que estiver sozinho quando cair, pois não haverá outro que o levante. E, se dois dormirem juntos, aquecer-se-ão mutuamente; mas um só como se aquecerá?",
    reference: "Eclesiastes 4:9-11",
  },
  {
    text: "Mulher virtuosa quem a achará? O seu valor muito excede ao de rubis. O coração do seu marido confia nela, e não lhe faltará lucro. Ela lhe faz bem e não mal, todos os dias da sua vida.",
    reference: "Provérbios 31:10-12",
  },
  {
    text: "Ninguém tem maior amor do que este: de dar alguém a sua vida pelos seus amigos. Vós sois meus amigos, se fizerdes o que eu vos mando.",
    reference: "João 15:13-14",
  },
];

export default function VersesSection() {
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-rose/10 mb-6">
            <BookOpen className="w-8 h-8 text-accent-rose" />
          </div>
          <p className="text-accent-rose tracking-[0.3em] uppercase text-sm mb-4">
            Palavras que inspiram
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground px-2">
            Versículos Sobre o Amor
          </h2>
        </motion.div>

        <div className="space-y-8">
          {verses.map((verse, index) => (
            <motion.div
              key={verse.reference}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + index * 0.15,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className={`group relative ${
                index % 2 === 0 ? "md:mr-16" : "md:ml-16"
              }`}
            >
              <div className="absolute -top-2 md:-top-4 -left-1 md:-left-2 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <Quote className="w-10 h-10 md:w-16 md:h-16 text-accent-rose" />
              </div>

              <div className="relative p-6 md:p-10 rounded-2xl border border-white/5 bg-surface/30 backdrop-blur-sm hover:border-accent-gold/20 transition-all duration-500">
                <p className="text-base md:text-xl leading-relaxed text-foreground/80 font-light italic">
                  &ldquo;{verse.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-8 h-px bg-accent-gold/50" />
                  <p className="text-sm font-medium text-accent-gold tracking-wide">
                    {verse.reference}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
