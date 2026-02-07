"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PrivacyPage() {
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
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.08),_transparent_60%)]" />
      <section className="pt-32 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto px-6"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm uppercase tracking-[0.3em] text-amber-300/70 mb-4"
          >
            Privacy, first
          </motion.p>
          <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-8">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-200/30 via-black to-amber-400/30 p-[2px]">
              <img
                src="/nuvia.png"
                alt="Nuvia"
                className="h-full w-full rounded-full object-cover bg-black"
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Privacy Policy
            </h1>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 md:p-10 backdrop-blur-sm"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Our privacy policy explains how we collect, use, and protect your data.
              We keep it minimal, secure, and never sell personal information.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              If you have questions about data handling or confidentiality, contact us
              and we will respond quickly.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-10 flex items-center gap-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-amber-300 text-black px-5 py-2.5 rounded-full font-semibold hover:bg-amber-400 transition-colors"
            >
              Contact
            </a>
            <Link href="/" className="text-white/80 hover:text-amber-300 transition-colors">
              Home
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
