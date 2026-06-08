import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  GiStaryu,
  GiBookmark,
  GiHearts,
  GiHand,
  GiSoap,
} from "react-icons/gi";

const milestones = [
  { year: "2000-2001", text: "Création de l'établissement avec le préscolaire uniquement" },
  { year: "2005", text: "Ouverture de la section élémentaire (CI)" },
  { year: "2010", text: "Extension jusqu'au CM2" },
  { year: "2015", text: "Premiers examens du CFEE avec 100% de réussite" },
  { year: "2020", text: "Reconnaissance d'excellence par l'Inspection Académique" },
  { year: "Aujourd'hui", text: "Plus de 500 élèves et une référence dans l'enseignement franco-islamique" },
];

const valuesList = [
  { icon: GiStaryu, title: "Excellence" },
  { icon: GiBookmark, title: "Discipline" },
  { icon: GiHearts, title: "Respect" },
  { icon: GiHand, title: "Foi" },
  { icon: GiSoap, title: "Solidarité" },
];

export default function APropos() {
  return (
    <>
      <Helmet>
        <title>À propos - Daroul Khourane Karim</title>
        <meta
          name="description"
          content="Découvrez l'histoire, la mission et les valeurs de Daroul Khourane Karim, un établissement d'enseignement franco-islamique de référence à Dakar."
        />
      </Helmet>

      {/* Page Header */}
      <section className="relative py-20 bg-gradient-to-br from-primary-dark via-primary to-emerald-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 left-5 w-32 h-32 border-4 border-gold rotate-45" />
          <div className="absolute bottom-5 right-10 w-24 h-24 border-4 border-white/30 rounded-full" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            À propos de nous
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-24 h-1 bg-gold mx-auto origin-center"
          />
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary text-center mb-4"
          >
            Notre histoire
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-gold mx-auto mb-16"
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot on timeline */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gold border-4 border-white shadow z-10" />

                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <span className="text-lg font-bold text-primary">{m.year}</span>
                    <p className="hidden md:block text-gray-600 mt-1">{m.text}</p>
                  </div>

                  {/* Mobile view */}
                  <div className="md:hidden flex-1 text-center bg-light p-6 rounded-xl shadow">
                    <span className="text-lg font-bold text-primary block mb-2">{m.year}</span>
                    <p className="text-gray-600">{m.text}</p>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <GiBookmark className="text-2xl text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Notre Mission</h3>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-1">•</span>
                  Offrir une éducation de qualité
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-1">•</span>
                  Former des citoyens responsables
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-1">•</span>
                  Transmettre les valeurs islamiques
                </li>
              </ul>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <GiStaryu className="text-2xl text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Notre Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                Devenir une référence de l'enseignement franco-islamique au Sénégal,
                reconnue pour l'excellence académique et l'épanouissement spirituel
                de ses élèves.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <GiHearts className="text-2xl text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">Nos Valeurs</h3>
              <div className="grid grid-cols-2 gap-3">
                {valuesList.map((v) => (
                  <div key={v.title} className="flex items-center gap-2 text-gray-600">
                    <v.icon className="text-gold text-sm" />
                    <span className="text-sm">{v.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Director's Word */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-primary mb-4">
              Mot du Directeur
            </h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="w-20 h-1 bg-gold mx-auto mb-12"
            />
            <div className="relative bg-light rounded-2xl p-8 md:p-12 shadow-lg">
              {/* Quote marks */}
              <div className="absolute top-4 left-6 text-6xl text-primary/10 font-serif leading-none">
                "
              </div>
              <div className="absolute bottom-4 right-6 text-6xl text-primary/10 font-serif leading-none">
                "
              </div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic relative z-10">
                "Depuis la création de Daroul Khourane Karim, notre engagement est resté
                le même : offrir à chaque enfant un cadre d'apprentissage où l'excellence
                académique rencontre les valeurs spirituelles. Nous croyons fermement que
                l'éducation est le plus bel héritage que nous puissions transmettre à nos
                enfants, et nous mettons tout en œuvre pour les préparer à devenir des
                citoyens éclairés et responsables, fiers de leur foi et de leur culture."
              </p>
              <p className="mt-6 font-semibold text-primary">— Mamadou Diop, Directeur</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-dark via-primary to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-4"
          >
            Prêt à rejoindre notre établissement ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/80 mb-8 max-w-xl mx-auto"
          >
            Inscrivez votre enfant dès maintenant et offrez-lui une éducation d'excellence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/inscriptions"
              className="inline-block px-8 py-3 bg-gold text-primary-dark font-semibold rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Inscrire mon enfant
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
