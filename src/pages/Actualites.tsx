import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { BsCalendar, BsArrowRight, BsNewspaper, BsEnvelope } from "react-icons/bs";

const articles = [
  {
    id: 1,
    category: "Rentrée scolaire",
    title: "Rentrée 2025-2026",
    date: "15 Septembre 2025",
    excerpt:
      "La rentrée des classes pour l'année scolaire 2025-2026 aura lieu le 15 Septembre. Tous les élèves sont priés de se présenter munis de leurs fournitures scolaires. Les inscriptions se poursuivent au secrétariat de l'établissement.",
    color: "from-green-400 to-emerald-600",
  },
  {
    id: 2,
    category: "Examens",
    title: "Résultats CFEE 2025",
    date: "10 Juillet 2025",
    excerpt:
      "Félicitations à tous nos élèves pour leur performance exceptionnelle aux examens du CFEE avec un taux de réussite de 98.5%. Un grand bravo aux enseignants pour leur dévouement.",
    color: "from-gold to-yellow-600",
  },
  {
    id: 3,
    category: "Événements",
    title: "Journée Portes Ouvertes",
    date: "20 Juin 2025",
    excerpt:
      "Venez découvrir notre établissement lors de la journée portes ouvertes. Visitez les classes, rencontrez l'équipe pédagogique et découvrez nos programmes éducatifs.",
    color: "from-blue-400 to-indigo-600",
  },
  {
    id: 4,
    category: "Concours",
    title: "Concours de Récitation",
    date: "5 Juin 2025",
    excerpt:
      "Inscrivez-vous au concours annuel de récitation du Coran. Plusieurs catégories sont disponibles selon les niveaux. De nombreux prix à gagner pour les meilleurs candidats.",
    color: "from-purple-400 to-violet-600",
  },
  {
    id: 5,
    category: "Événements",
    title: "Cérémonie de Fin d'Année",
    date: "30 Juin 2025",
    excerpt:
      "La cérémonie de fin d'année aura lieu dans la cour principale. Au programme : discours, remise de prix et spectacle préparé par les élèves de tous les cycles.",
    color: "from-orange-400 to-red-600",
  },
  {
    id: 6,
    category: "Rentrée scolaire",
    title: "Inscriptions 2025-2026",
    date: "1 Juin 2025",
    excerpt:
      "Les pré-inscriptions pour la prochaine année scolaire sont ouvertes. Rendez-vous au secrétariat avec les documents requis : extrait de naissance, photos et bulletin.",
    color: "from-teal-400 to-cyan-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Actualites() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <>
      <Helmet>
        <title>Actualités - Daroul Khourane Karim</title>
        <meta
          name="description"
          content="Restez informé des dernières nouvelles de l'établissement Daroul Khourane Karim"
        />
      </Helmet>

      <section className="relative pt-28 pb-16 bg-light">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <BsNewspaper className="mx-auto text-primary text-5xl mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
              Actualités
            </h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-4" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Restez informé des dernières nouvelles de l'établissement
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                variants={itemVariants}
                className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative overflow-hidden h-56">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${article.color} transition-transform duration-500 group-hover:scale-110`}
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BsNewspaper className="text-white/60 text-6xl" />
                  </div>
                  <span className="absolute top-4 left-4 bg-white/90 text-primary-dark text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                    {article.category}
                  </span>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/90 text-sm">
                    <BsCalendar />
                    <span>{article.date}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed line-clamp-3 mb-4">
                    {article.excerpt}
                  </p>
                  <button className="inline-flex items-center gap-2 text-primary font-semibold hover:text-gold transition-colors group/btn">
                    Lire la suite
                    <BsArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-12 text-white text-center"
          >
            <BsEnvelope className="mx-auto text-4xl mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Restez connecté
            </h2>
            <p className="text-white/80 mb-8 max-w-lg mx-auto">
              Recevez nos dernières actualités directement dans votre boîte mail
            </p>

            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-gold font-semibold text-lg"
              >
                Merci pour votre abonnement !
              </motion.p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  required
                  className="flex-1 px-5 py-3 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <button
                  type="submit"
                  className="bg-gold text-primary-dark font-bold px-6 py-3 rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
                >
                  S'abonner
                  <BsArrowRight />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
