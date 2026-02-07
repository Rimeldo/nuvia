'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.08),_transparent_60%)]" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="text-center p-12 max-w-2xl"
      >
        <motion.p
          variants={itemVariants}
          className="text-sm uppercase tracking-[0.3em] text-amber-300/70 mb-4"
        >
          Concierge contact
        </motion.p>
        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-4">
          Contact page is currently private
        </motion.h1>
        <motion.p variants={itemVariants} className="text-gray-300 mb-8">
          We keep a low profile. Use the form below and we will reply with a
          personal, secure introduction.
        </motion.p>
        <motion.div variants={itemVariants}>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-300 hover:bg-amber-400 text-black px-8 py-3 rounded-full font-semibold shadow-lg shadow-amber-300/40 transition-all duration-300"
          >
            Contact via secure form
          </a>
        </motion.div>
      </motion.div>
    </main>
  );
}
