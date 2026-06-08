import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  GiBookmark,
  GiStaryu,
  GiHearts,
  GiHand,
  GiSoap,
} from "react-icons/gi";
import { BsEmojiSmile, BsBook, BsTrophy, BsPeople, BsGraphUpArrow, BsClockHistory, BsMortarboard } from "react-icons/bs";

const stats = [
  { icon: BsClockHistory, value: "20+", label: "Ans d'expérience", suffix: "" },
  { icon: BsGraphUpArrow, value: "95", label: "Réussite CFEE", suffix: "%" },
  { icon: BsPeople, value: "500+", label: "Élèves formés", suffix: "" },
];

const cycles = [
  {
    icon: BsEmojiSmile,
    title: "Préscolaire",
    desc: "Éveil et développement dès le plus jeune âge dans un cadre bienveillant.",
    link: "/cycles#prescolaire",
  },
  {
    icon: BsBook,
    title: "Élémentaire",
    desc: "Un enseignement solide alliant programme national et valeurs islamiques.",
    link: "/cycles#elementaire",
  },
  {
    icon: BsMortarboard,
    title: "Moyen",
    desc: "Préparation aux examens avec un accompagnement personnalisé.",
    link: "/cycles#moyen",
  },
];

const values = [
  { icon: GiStaryu, title: "Excellence" },
  { icon: GiBookmark, title: "Discipline" },
  { icon: GiHearts, title: "Respect" },
  { icon: GiHand, title: "Foi" },
  { icon: GiSoap, title: "Solidarité" },
];

function Counter({ value, suffix }: { value: string; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace("+", ""));
  const isK = value.includes("+");

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}{isK ? "+" : ""}{suffix}
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Accueil() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreviewSection />
      <CyclesSection />
      <ValuesSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/image-1.jpeg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/90 via-primary/85 to-emerald-600/90" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight"
        >
          Daroul Khourane Karim<br className="hidden sm:block" />
          Aminatou Bintou Wahabine
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-3xl md:text-4xl text-gold mb-6 font-arabic"
          dir="rtl"
        >
          دار القران الكريم أميناتو بنت وهابين
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-white/90 mb-2 font-semibold"
        >
          Votre réussite, notre fierté
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto"
        >
          Depuis plus de 20 ans, nous accompagnons les enfants vers l'excellence académique et spirituelle.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/inscriptions"
            className="px-8 py-3 bg-gold text-primary-dark font-semibold rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
          >
            Inscrire mon enfant
          </Link>
          <Link
            to="/contact"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
          >
            Nous contacter
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="py-20 bg-light">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
            >
              <stat.icon className="text-4xl text-primary mx-auto mb-4" />
              <div className="text-4xl font-bold text-primary mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutPreviewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Qui sommes-nous ?
            </h2>
            <div className="w-20 h-1 bg-gold mb-6" />
            <p className="text-gray-600 mb-6 leading-relaxed">
              Daroul Khourane Karim est un établissement d'enseignement franco-islamique
              situé à Dakar. Depuis plus de 20 ans, nous nous engageons à offrir une
              éducation de qualité alliant le programme national sénégalais aux valeurs
              islamiques fondamentales.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Notre approche pédagogique unique permet à chaque élève de développer son
              plein potentiel académique tout en grandissant dans un environnement
              spirituel enrichissant.
            </p>
            <Link
              to="/a-propos"
              className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
            >
              En savoir plus
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
              <BsTrophy className="text-8xl text-gold opacity-60" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CyclesSection() {
  return (
    <section className="py-20 bg-light">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-4"
        >
          Nos cycles d'enseignement
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gold mx-auto mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cycles.map((cycle) => (
            <motion.div
              key={cycle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
            >
              <cycle.icon className="text-5xl text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">
                {cycle.title}
              </h3>
              <p className="text-gray-600 mb-4">{cycle.desc}</p>
              <Link
                to={cycle.link}
                className="text-primary font-semibold hover:text-primary-dark underline underline-offset-2"
              >
                Voir plus
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-4"
        >
          Nos valeurs
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gold mx-auto mb-12"
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {values.map((val) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center p-6 bg-light rounded-xl hover:bg-primary/5 transition-colors"
            >
              <val.icon className="text-4xl text-primary mb-3" />
              <span className="text-sm font-semibold text-gray-700">
                {val.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
