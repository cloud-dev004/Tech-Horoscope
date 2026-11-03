import { Link } from "react-router-dom";
import { FileText, ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "./icons/SocialIcons";
import { personalInfo } from "../data/profile";

const footerNavLinks = [
  { to: "/#projects", label: "Projects" },
  { to: "/#experience", label: "Experience" },
  { to: "/#skills", label: "Skills" },
  { to: "/#education", label: "Education" },
  { to: "/contact", label: "Contact" },
];

const Footer = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative w-full bg-[#FAECD6] pt-16 pb-12 overflow-hidden z-20 border-t border-[#111111]/10 text-[#111111]">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-16">
          {/* Left Column: Branding and Short Line */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-bold text-lg tracking-tight text-[#111111] hover:text-[#D72638] transition-colors"
            >
              <span className="w-8 h-8 rounded-lg bg-[#D72638] flex items-center justify-center font-mono text-xs font-bold text-[#FFF3E0] shadow-sm">
                PM
              </span>
              <span>{personalInfo.name}</span>
            </Link>
            <p className="text-[#333333] text-sm leading-relaxed max-w-sm">
              Full Stack Developer with internship experience in MERN stack and
              AWS cloud deployments.
            </p>
            <div className="pt-2 flex items-center gap-2 font-mono text-xs text-[#555555]">
              <span className="w-2 h-2 rounded-full bg-[#D72638]" />
              <span>{personalInfo.availability}</span>
            </div>
          </div>

          {/* Middle Column: Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#D72638] font-bold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-medium" role="list">
              {footerNavLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#333333] hover:text-[#D72638] transition-colors inline-block hover:translate-x-1 duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Connect */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#D72638] font-bold mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm font-medium" role="list">
              <li>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#333333] hover:text-[#D72638] transition-colors group"
                >
                  <Github className="w-4 h-4 text-[#111111] group-hover:text-[#D72638] transition-colors" />
                  <span>GitHub</span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#555555] group-hover:text-[#D72638] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#333333] hover:text-[#D72638] transition-colors group"
                >
                  <Linkedin className="w-4 h-4 text-[#111111] group-hover:text-[#D72638] transition-colors" />
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#555555] group-hover:text-[#D72638] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#333333] hover:text-[#D72638] transition-colors group"
                >
                  <FileText className="w-4 h-4 text-[#111111] group-hover:text-[#D72638] transition-colors" />
                  <span>Resume</span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#555555] group-hover:text-[#D72638] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-[#333333] hover:text-[#D72638] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#111111] group-hover:text-[#D72638] transition-colors" />
                  <span className="text-xs break-all">
                    {personalInfo.email}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#111111]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[#555555]">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with
            React &amp; Tailwind.
          </p>
          <p>Open to work &middot; India (hybrid/on-site) &middot; Remote</p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
