import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { BsCheckCircle, BsFileText, BsCalendar, BsPerson, BsTelephone, BsEnvelope, BsListCheck } from "react-icons/bs";

const classes = [
  "Mini Section",
  "Moyenne Section",
  "Grande Section",
  "CI",
  "CP",
  "CE1",
  "CE2",
  "CM1",
  "CM2",
];

interface FormData {
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  classWanted: string;
  message: string;
}

const initialForm: FormData = {
  parentName: "",
  phone: "",
  email: "",
  childName: "",
  classWanted: "",
  message: "",
};

const SENEGAL_PHONE_REGEX = /^(77|76|75|78|70|33)\d{7}$/;

export default function Inscriptions() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.parentName.trim()) newErrors.parentName = "Ce champ est requis";
    if (!form.phone.trim()) {
      newErrors.phone = "Ce champ est requis";
    } else if (!SENEGAL_PHONE_REGEX.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Numéro sénégalais invalide (77 123 45 67)";
    }
    if (!form.email.trim()) {
      newErrors.email = "Ce champ est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email invalide";
    }
    if (!form.childName.trim()) newErrors.childName = "Ce champ est requis";
    if (!form.classWanted) newErrors.classWanted = "Sélectionnez une classe";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("📝 Nouvelle inscription :", form);
    setSubmitted(true);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 pt-6 pb-2 rounded-lg border text-gray-800 bg-white outline-none transition-all duration-300 peer ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
        : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
    }`;

  const labelClass = (field: keyof FormData) =>
    `absolute left-4 top-1/2 -translate-y-1/2 text-sm transition-all duration-200 pointer-events-none ${
      errors[field] ? "text-red-400" : "text-gray-400"
    } peer-focus:text-xs peer-focus:-top-1 peer-focus:translate-y-0 ${
      form[field] ? "text-xs -top-1 translate-y-0" : ""
    }`;

  return (
    <>
      <Helmet>
        <title>Inscriptions - Daroul Khourane Karim</title>
        <meta name="description" content="Pré-inscrivez votre enfant à Daroul Khourane Karim. Formulaire d'inscription en ligne simple et rapide." />
      </Helmet>

      <section className="pt-28 pb-16 px-4 bg-light min-h-screen">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <BsFileText className="text-5xl mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-3">
              Inscriptions
            </h1>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
            <p className="text-gray-600 mt-4 text-lg">
              Remplissez le formulaire ci-dessous pour pré-inscrire votre enfant
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-2"
              ref={formRef}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 20, stiffness: 200 }}
                    className="bg-white rounded-2xl shadow-lg p-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", damping: 15, stiffness: 200 }}
                      className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary flex items-center justify-center"
                    >
                      <BsCheckCircle className="text-white text-5xl" />
                    </motion.div>
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-2xl font-bold text-primary-dark mb-3"
                    >
                      Demande envoyée avec succès !
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-gray-600 mb-6"
                    >
                      Nous vous contacterons dans les plus brefs délais.
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      onClick={() => {
                        setSubmitted(false);
                        setForm(initialForm);
                        setErrors({});
                      }}
                      className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                    >
                      Nouvelle inscription
                    </motion.button>

                    {Array.from({ length: 8 }).map((_, i) => {
                      const colors = ["bg-gold", "bg-primary", "bg-pink-400", "bg-blue-400"];
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                            y: [0, -60 - Math.random() * 80],
                            x: [0, (i % 2 === 0 ? 1 : -1) * (30 + Math.random() * 60)],
                          }}
                          transition={{
                            duration: 1.5,
                            delay: 0.3 + i * 0.1,
                            ease: "easeOut",
                          }}
                          className={`absolute w-3 h-3 rounded-full ${colors[i % colors.length]}`}
                          style={{
                            left: `${30 + i * 8}%`,
                            top: "50%",
                          }}
                        />
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-lg p-6 md:p-8 relative overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">
                      <div className="relative">
                        <input
                          id="parentName"
                          type="text"
                          value={form.parentName}
                          onChange={(e) => handleChange("parentName", e.target.value)}
                          className={inputClass("parentName")}
                          placeholder=" "
                        />
                        <label htmlFor="parentName" className={labelClass("parentName")}>
                          Nom du parent *
                        </label>
                        {errors.parentName && (
                          <p className="text-red-400 text-xs mt-1">{errors.parentName}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          className={inputClass("phone")}
                          placeholder=" "
                        />
                        <label htmlFor="phone" className={labelClass("phone")}>
                          Téléphone *
                        </label>
                        {errors.phone && (
                          <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className={inputClass("email")}
                          placeholder=" "
                        />
                        <label htmlFor="email" className={labelClass("email")}>
                          Email *
                        </label>
                        {errors.email && (
                          <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="childName"
                          type="text"
                          value={form.childName}
                          onChange={(e) => handleChange("childName", e.target.value)}
                          className={inputClass("childName")}
                          placeholder=" "
                        />
                        <label htmlFor="childName" className={labelClass("childName")}>
                          Nom de l'enfant *
                        </label>
                        {errors.childName && (
                          <p className="text-red-400 text-xs mt-1">{errors.childName}</p>
                        )}
                      </div>

                      <div className="relative md:col-span-2">
                        <select
                          id="classWanted"
                          value={form.classWanted}
                          onChange={(e) => handleChange("classWanted", e.target.value)}
                          className={`w-full px-4 pt-6 pb-2 rounded-lg border text-gray-800 bg-white outline-none transition-all duration-300 appearance-none cursor-pointer ${
                            errors.classWanted
                              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                              : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
                          }`}
                        >
                          <option value="" disabled>
                            Sélectionnez une classe
                          </option>
                          {classes.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <label
                          htmlFor="classWanted"
                          className={`absolute left-4 -top-1 text-xs transition-all duration-200 pointer-events-none ${
                            errors.classWanted ? "text-red-400" : "text-gray-400"
                          }`}
                        >
                          Classe souhaitée *
                        </label>
                        {errors.classWanted && (
                          <p className="text-red-400 text-xs mt-1">{errors.classWanted}</p>
                        )}
                      </div>

                      <div className="relative md:col-span-2">
                        <textarea
                          id="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          className="w-full px-4 pt-6 pb-2 rounded-lg border border-gray-300 text-gray-800 bg-white outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                          placeholder=" "
                        />
                        <label
                          htmlFor="message"
                          className="absolute left-4 top-4 text-sm text-gray-400 transition-all duration-200 pointer-events-none peer-focus:text-xs peer-focus:-top-1 peer-focus:translate-y-0"
                        >
                          Message optionnel
                        </label>
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-6 py-3.5 bg-gold text-white font-semibold rounded-lg text-lg shadow-lg shadow-gold/30 hover:shadow-xl hover:shadow-gold/40 transition-all duration-300 cursor-pointer"
                    >
                      Envoyer ma demande
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
                  <BsTelephone className="text-gold" />
                  Contact
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-3">
                    <BsTelephone className="text-primary shrink-0" />
                    77 439 06 32 / 77 522 34 32
                  </li>
                  <li className="flex items-center gap-3">
                    <BsEnvelope className="text-primary shrink-0" />
                    aminatoubw123@gmail.com
                  </li>
                  <li className="flex items-center gap-3">
                    <BsCalendar className="text-primary shrink-0" />
                    Lun - Ven : 8h - 17h
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
                  <BsListCheck className="text-gold" />
                  Documents requis
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-3">
                    <BsPerson className="text-primary shrink-0 mt-0.5" />
                    Extrait de naissance de l'enfant
                  </li>
                  <li className="flex items-start gap-3">
                    <BsFileText className="text-primary shrink-0 mt-0.5" />
                    Carnet de santé
                  </li>
                  <li className="flex items-start gap-3">
                    <BsFileText className="text-primary shrink-0 mt-0.5" />
                    2 photos d'identité
                  </li>
                  <li className="flex items-start gap-3">
                    <BsFileText className="text-primary shrink-0 mt-0.5" />
                    Photocopie du livret de famille
                  </li>
                  <li className="flex items-start gap-3">
                    <BsCheckCircle className="text-primary shrink-0 mt-0.5" />
                    Certificat de vaccination
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
