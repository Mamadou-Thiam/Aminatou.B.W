import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  BsTrophy,
  BsGraphUpArrow,
  BsStar,
  BsHeart,
  BsPeople,
  BsShield,
  BsAward,
  BsQuote,
} from "react-icons/bs";

function AnimatedCounter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals).replace(".", ",")}
      {suffix}
    </span>
  );
}

function BarChart({
  data,
  barColor,
}: {
  data: { label: string; value: number }[];
  barColor: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-4">
      {data.map((item) => (
        <div key={item.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium text-gray-700">{item.label}</span>
            <span className="text-gray-500">{item.value}%</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-gray-200">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${item.value}%` } : { width: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full ${barColor}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const testimonials = [
  {
    name: "Fatima Diallo",
    role: "Parent d'élève",
    quote:
      "Un cadre idéal pour l'épanouissement de nos enfants. Le suivi est rigoureux et l'ambiance chaleureuse.",
  },
  {
    name: "Moussa Ndiaye",
    role: "Parent d'élève",
    quote:
      "Les résultats parlent d'eux-mêmes. Mon enfant a progressé aussi bien sur le plan scolaire que spirituel.",
  },
  {
    name: "Aminata Fall",
    role: "Parent d'élève",
    quote:
      "Je recommande vivement cette école. L'équipe pédagogique est dévouée et les valeurs transmises sont excellentes.",
  },
];

const raisons = [
  {
    icon: BsAward,
    title: "Excellence académique",
    desc: "Taux de réussite exceptionnel aux examens nationaux.",
  },
  {
    icon: BsShield,
    title: "Encadrement de qualité",
    desc: "Des enseignants qualifiés et un suivi personnalisé.",
  },
  {
    icon: BsPeople,
    title: "Ambiance familiale",
    desc: "Une école à taille humaine où chaque enfant est connu et suivi.",
  },
  {
    icon: BsStar,
    title: "Valeurs islamiques",
    desc: "Un enseignement ancré dans les valeurs de l'Islam et du Coran.",
  },
];

export default function Resultats() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>Nos Résultats - Daroul Khourane Karim</title>
        <meta
          name="description"
          content="Découvrez les résultats exceptionnels de Daroul Khourane Karim : CFEE 95,83%, Entrée en 6ème 100%."
        />
      </Helmet>

      {/* Header */}
      <section className="relative bg-primary py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-4xl font-bold text-white md:text-5xl"
          >
            Nos Résultats
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto h-1 w-24 rounded bg-gold"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* RESULTATS CARDS */}
        <div className="mb-20 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-8 text-center text-white shadow-lg"
          >
            <BsTrophy className="mx-auto mb-4 text-5xl text-gold" />
            <p className="text-5xl font-bold">
              <AnimatedCounter value={95.83} decimals={2} suffix="%" />
            </p>
            <p className="mt-2 text-lg text-white/80">Taux de réussite CFEE</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="rounded-2xl bg-gradient-to-br from-gold to-yellow-500 p-8 text-center text-primary-dark shadow-lg"
          >
            <BsGraphUpArrow className="mx-auto mb-4 text-5xl" />
            <p className="text-5xl font-bold">
              <AnimatedCounter value={100} suffix="%" />
            </p>
            <p className="mt-2 text-lg text-primary-dark/80">
              Taux d'admission en 6<sup>ème</sup>
            </p>
          </motion.div>
        </div>

        {/* CHARTS */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <h2 className="mb-10 text-center text-3xl font-bold text-primary-dark">
            Évolution des Résultats
          </h2>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="mb-6 text-xl font-semibold text-primary-dark">
                CFEE par année
              </h3>
              <BarChart
                data={[
                  { label: "2021", value: 90 },
                  { label: "2022", value: 92 },
                  { label: "2023", value: 94 },
                  { label: "2024", value: 95.83 },
                ]}
                barColor="bg-primary"
              />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="mb-6 text-xl font-semibold text-primary-dark">
                Entrée en 6<sup>ème</sup> par année
              </h3>
              <BarChart
                data={[
                  { label: "2021", value: 95 },
                  { label: "2022", value: 97 },
                  { label: "2023", value: 98 },
                  { label: "2024", value: 100 },
                ]}
                barColor="bg-gold"
              />
            </div>
          </div>
        </motion.section>

        {/* TESTIMONIALS */}
        <section className="mb-20">
          <h2 className="mb-10 text-center text-3xl font-bold text-primary-dark">
            Témoignages
          </h2>

          <div className="relative mx-auto max-w-2xl">
            <div className="flex justify-center">
              <BsQuote className="text-6xl text-gold/30" />
            </div>

            <div className="relative h-48">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center"
                >
                  <p className="mb-6 text-lg italic leading-relaxed text-gray-600">
                    "{testimonials[currentTestimonial].quote}"
                  </p>
                  <div>
                    <p className="font-semibold text-primary-dark">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-sm text-gray-400">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === currentTestimonial ? "bg-primary" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* POURQUOI NOUS CHOISIR */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-10 text-center text-3xl font-bold text-primary-dark">
            Pourquoi nous choisir ?
          </h2>

          <div className="grid gap-6 md:grid-cols-4">
            {raisons.map((raison, i) => (
              <motion.div
                key={raison.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <raison.icon className="text-2xl" />
                </div>
                <h3 className="mb-2 font-semibold text-primary-dark">
                  {raison.title}
                </h3>
                <p className="text-sm text-gray-500">{raison.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </>
  );
}
