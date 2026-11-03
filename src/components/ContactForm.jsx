import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { useContactForm } from "../hooks/useContactForm";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    submitStatus,
    toastMessage,
  } = useContactForm();
  const prefersReducedMotion = useReducedMotion();
  const [showSuccessText, setShowSuccessText] = useState(false);

  useEffect(() => {
    if (submitStatus === "success") {
      setShowSuccessText(true);
      const timer = setTimeout(() => setShowSuccessText(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="space-y-[20px] w-full">
        {/* Anti-spam Honeypot */}
        <div style={{ display: "none" }} aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            {...register("website")}
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid sm:grid-cols-2 grid-cols-1 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-xs font-mono uppercase tracking-wider text-zinc-400"
            >
              Your Name
            </label>
            <input
              {...register("name")}
              id="name"
              type="text"
              autoComplete="name"
              aria-label="Name"
              aria-required="true"
              aria-invalid={!!errors.name}
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors min-h-[48px] placeholder:text-zinc-600 text-sm text-zinc-100"
              placeholder="e.g. Linus Torvalds"
            />
            {errors.name && (
              <p className="text-rose-400 text-xs font-mono">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-xs font-mono uppercase tracking-wider text-zinc-400"
            >
              Email Address
            </label>
            <input
              {...register("email")}
              id="email"
              type="email"
              autoComplete="email"
              aria-label="Email"
              aria-required="true"
              aria-invalid={!!errors.email}
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors min-h-[48px] placeholder:text-zinc-600 text-sm text-zinc-100"
              placeholder="e.g. linus@kernel.org"
            />
            {errors.email && (
              <p className="text-rose-400 text-xs font-mono">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2 flex flex-col">
          <label
            htmlFor="message"
            className="text-xs font-mono uppercase tracking-wider text-zinc-400"
          >
            Project / Opportunity Details
          </label>
          <textarea
            {...register("message")}
            id="message"
            autoComplete="off"
            aria-label="Message"
            aria-required="true"
            aria-invalid={!!errors.message}
            className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors resize-y min-h-[140px] placeholder:text-zinc-600 text-sm text-zinc-100 block"
            placeholder="Write your message here..."
          />
          {errors.message && (
            <p className="text-rose-400 text-xs font-mono">
              {errors.message.message}
            </p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={isSubmitting || showSuccessText}
          whileHover={
            prefersReducedMotion || isSubmitting || showSuccessText
              ? {}
              : { y: -1 }
          }
          whileTap={
            prefersReducedMotion || isSubmitting || showSuccessText
              ? {}
              : { scale: 0.99 }
          }
          transition={{ duration: 0.15 }}
          className={`w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold h-[48px] rounded-lg transition-colors text-sm shadow-sm ${
            isSubmitting
              ? "cursor-wait opacity-70"
              : showSuccessText
                ? "bg-[#6d7f49] hover:bg-[#6d7f49] text-[#faf5e4] cursor-default"
                : ""
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending...</span>
            </>
          ) : showSuccessText ? (
            <>
              <span>Message Sent Successfully ✓</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={15} />
            </>
          )}
        </motion.button>

        <p className="text-xs text-zinc-400 text-center pt-1 font-mono">
          Prefer email directly? Reach me at{" "}
          <a
            href="mailto:peratchimanikandan7@gmail.com"
            className="text-amber-400 hover:underline font-semibold"
          >
            peratchimanikandan7@gmail.com
          </a>
        </p>
      </form>

      {/* Premium Toast Notification */}
      <AnimatePresence>
        {submitStatus && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border font-medium text-sm flex items-start gap-3 whitespace-pre-line max-w-[calc(100vw-3rem)] ${
              submitStatus === "success"
                ? "bg-[#6d7f49]/20 border-[#6d7f49]/40 text-[#faf5e4]"
                : "bg-red-500/10 border-red-500/20 text-red-400"
            }`}
          >
            {submitStatus === "success" ? (
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            ) : (
              <span className="text-lg leading-none mt-0.5 shrink-0">!</span>
            )}
            <div>{toastMessage}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
