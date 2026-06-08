import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  BsBook,
  BsPencil,
  BsCalculator,
  BsFlask,
  BsHeart,
  BsTranslate,
  BsStars,
  BsHandIndex,
  BsSun,
  BsEmojiSmile,
} from "react-icons/bs";

const prescolaireSubs = [
  {
    icon: BsStars,
    title: "Éveil",
    desc: "Stimuler la curiosité naturelle de l'enfant à travers des activités sensorielles et ludiques adaptées à son âge.",
  },
  {
    icon: BsHandIndex,
    title: "Motricité",
    desc: "Développer la coordination et les habiletés motrices fines et globales par des jeux et des exercices progressifs.",
  },
  {
    icon: BsSun,
    title: "Découverte",
    desc: "Explorer le monde environnant avec des ateliers d'éveil scientifique, artistique et culturel enrichissants.",
  },
];

const elementaireSubjects = [
  {
    icon: BsPencil,
    name: "Français",
    desc: "Lecture, écriture, grammaire et expression orale pour maîtriser la langue française.",
  },
  {
    icon: BsCalculator,
    name: "Mathématiques",
    desc: "Numération, géométrie, résolution de problèmes et raisonnement logique.",
  },
  {
    icon: BsFlask,
    name: "Sciences",
    desc: "Découverte du monde vivant, de la matière et des phénomènes scientifiques.",
  },
  {
    icon: BsHeart,
    name: "Éducation Islamique",
    desc: "Apprentissage du Coran, des valeurs islamiques et de la morale.",
  },
  {
    icon: BsTranslate,
    name: "Arabe",
    desc: "Langue arabe : lecture, écriture et communication.",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function Cycles() {
  return (
    <>
      <Helmet>
        <title>Nos Cycles d'Enseignement - Daroul Khourane Karim</title>
        <meta
          name="description"
          content="Découvrez nos cycles d'enseignement : Préscolaire (3-5 ans) et Élémentaire (CI-CM2) à Daroul Khourane Karim."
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
            Nos Cycles d'Enseignement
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
        {/* PRESCOLAIRE */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
          className="mb-20 rounded-3xl bg-green-50 p-8 md:p-12"
        >
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
              <BsEmojiSmile className="text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary-dark">
                Cycle Préscolaire
              </h2>
              <p className="mt-1 text-gray-600">De 3 à 5 ans</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {prescolaireSubs.map((sub, i) => (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.4, ease: "easeOut" }}
                className="group rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <sub.icon className="text-xl" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-primary-dark">
                  {sub.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {sub.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-primary/10 p-4 text-center">
            <p className="text-sm font-medium text-primary-dark">
              Horaires adaptés aux tout-petits &bull; Encadrement bienveillant
              &bull; Activités ludiques et éducatives
            </p>
          </div>
        </motion.section>

        {/* ELEMENTAIRE */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
        >
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold">
              <BsBook className="text-2xl text-primary-dark" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary-dark">
                Cycle Élémentaire
              </h2>
              <p className="mt-1 text-gray-600">
                Du CI au CM2 &mdash; 6 niveaux d'excellence
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {elementaireSubjects.map((subject, i) => (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                className="group rounded-2xl border border-gold/20 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-primary-dark">
                  <subject.icon className="text-2xl" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary-dark">
                  {subject.name}
                </h3>
                <p className="text-xs leading-relaxed text-gray-500">
                  {subject.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Enseignement bilingue",
                desc: "Français & Arabe",
              },
              {
                label: "Programme structuré",
                desc: "Suivi pédagogique personnalisé",
              },
              {
                label: "Valeurs islamiques",
                desc: "Éducation spirituelle et morale",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                className="rounded-xl border border-primary/10 bg-primary/5 p-4 text-center"
              >
                <p className="font-semibold text-primary-dark">{item.label}</p>
                <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </>
  );
}
