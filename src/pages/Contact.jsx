import { motion } from "framer-motion";
import { Mail, Smartphone } from "lucide-react";
import ContactForm from "../components/ContactForm.jsx";
import { personalInfo } from "../data/profile";

const Contact = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mb-12 md:mb-16"
      >
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-amber-400 mb-4">
          Contact
        </div>
        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight text-zinc-100 mb-4">
          Get in Touch
        </h1>
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
          I am actively looking for full-time Full Stack Developer roles in
          India (hybrid/on-site) and remote. Reach out via email, phone, or the
          form below.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1 space-y-4"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="group block p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-zinc-800/80 text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors">
                <Mail size={18} />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Email
              </span>
            </div>
            <p className="text-sm font-mono text-zinc-200 group-hover:text-amber-400 transition-colors break-all">
              {personalInfo.email}
            </p>
          </a>

          <a
            href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
            className="group block p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-zinc-800/80 text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors">
                <Smartphone size={18} />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Phone
              </span>
            </div>
            <p className="text-sm font-mono text-zinc-200 group-hover:text-amber-400 transition-colors">
              {personalInfo.phone}
            </p>
          </a>

          <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/60 text-xs text-zinc-400 space-y-2">
            <div className="text-zinc-300 font-medium">Availability</div>
            <p className="leading-relaxed">
              Based in India (IST / UTC+5:30). Open to roles across India
              (hybrid/on-site) and remote opportunities.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-zinc-900/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-zinc-800/80 shadow-xl"
        >
          <ContactForm />
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
