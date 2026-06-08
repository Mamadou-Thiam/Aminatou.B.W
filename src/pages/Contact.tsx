import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  BsGeoAlt,
  BsTelephone,
  BsEnvelope,
  BsClock,
  BsSend,
  BsWhatsapp,
  BsFacebook,
  BsYoutube,
  BsCheckCircle,
} from "react-icons/bs";

const contactInfo = [
  {
    icon: BsGeoAlt,
    label: "Adresse",
    value: "Cité Fadia, Guédiawaye, Dakar, Sénégal",
    href: null,
  },
  {
    icon: BsTelephone,
    label: "Téléphone",
    value: "77 439 06 32 / 77 522 34 32",
    href: "tel:+221774390632",
  },
  {
    icon: BsEnvelope,
    label: "Email",
    value: "aminatoubw123@gmail.com",
    href: "mailto:aminatoubw123@gmail.com",
  },
  {
    icon: BsClock,
    label: "Horaires d'ouverture",
    value: "Lun-Ven: 8h - 17h | Sam: 8h - 12h",
    href: null,
  },
];

const socialLinks = [
  { icon: BsWhatsapp, href: "https://wa.me/221774390632", label: "WhatsApp" },
  { icon: BsFacebook, href: "#", label: "Facebook" },
  { icon: BsYoutube, href: "#", label: "YouTube" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Le nom est requis";
    if (!form.email.trim()) errs.email = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Email invalide";
    if (!form.subject.trim()) errs.subject = "Le sujet est requis";
    if (!form.message.trim()) errs.message = "Le message est requis";
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <Helmet>
        <title>Contact - Daroul Khourane Karim</title>
        <meta
          name="description"
          content="Contactez Daroul Khourane Karim à Guédiawaye, Dakar, Sénégal"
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
            <BsSend className="mx-auto text-primary text-5xl mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
              Contactez-nous
            </h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-4" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nous sommes à votre écoute pour toute information ou demande
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {contactInfo.map((info) => (
                <motion.div
                  key={info.label}
                  variants={itemVariants}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <info.icon className="text-primary text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-500 text-sm uppercase tracking-wider mb-1">
                        {info.label}
                      </h3>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-primary-dark font-medium hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-primary-dark font-medium">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                variants={itemVariants}
                className="rounded-2xl overflow-hidden shadow-lg h-72"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.634!2d-17.397!3d14.774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQ2JzI2LjQiTiAxN8KwMjMnNDkuMiJX!5e0!3m2!1sfr!2ssn!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-primary-dark mb-6">
                  Envoyez-nous un message
                </h2>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 bg-green-50 text-green-700 p-4 rounded-xl mb-6 border border-green-200"
                  >
                    <BsCheckCircle className="text-xl flex-shrink-0" />
                    <p className="font-medium">
                      Message envoyé avec succès ! Nous vous répondrons dans les
                      plus brefs délais.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {[
                    { label: "Nom complet", name: "name", type: "text" },
                    { label: "Adresse email", name: "email", type: "email" },
                    { label: "Sujet", name: "subject", type: "text" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name as keyof typeof form]}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors[field.name]
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-200 focus:ring-primary"
                        } bg-gray-50 focus:outline-none focus:ring-2 transition-colors`}
                      />
                      {errors[field.name] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.message
                          ? "border-red-400 focus:ring-red-400"
                          : "border-gray-200 focus:ring-primary"
                      } bg-gray-50 focus:outline-none focus:ring-2 transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-yellow-400 text-primary-dark font-bold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg"
                  >
                    Envoyer le message
                    <BsSend />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-2xl font-bold text-primary-dark mb-6">
              Suivez-nous
            </h2>
            <div className="flex justify-center gap-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors text-2xl"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
            <p className="text-gray-600">
              Ou appelez-nous directement au{" "}
              <a
                href="tel:+221774390632"
                className="text-primary font-bold hover:text-gold transition-colors"
              >
                77 439 06 32
              </a>{" "}
              /{" "}
              <a
                href="tel:+221775223432"
                className="text-primary font-bold hover:text-gold transition-colors"
              >
                77 522 34 32
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
