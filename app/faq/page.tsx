'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';

export default function FAQ() {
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
  const faqs = [
    {
      question: 'What services does Nuvia Agency provide?',
      answer:
        'We provide comprehensive OnlyFans management including account management, marketing, content strategy, fan communication, revenue optimization, financial planning, and 24/7 support. Our goal is to handle all business aspects so you can focus on content creation.',
    },
    {
      question: 'How much does Nuvia Agency charge?',
      answer:
        'We work on a commission-based model with no upfront fees. Our rates range from 15% to 20% depending on the package, with custom arrangements available for premium services. You only pay when you earn, so we are invested in your success.',
    },
    {
      question: 'How long does it take to see results?',
      answer:
        'Most creators see noticeable improvements within the first 30-60 days. However, building a sustainable, profitable OnlyFans business is a long-term process. We focus on steady, consistent growth rather than quick spikes that do not last.',
    },
    {
      question: 'Do I need to have an existing OnlyFans account?',
      answer:
        'No! We work with both new creators and established accounts. If you are just starting, we will help you set up your account properly from day one. If you already have an account, we will optimize and scale what you have built.',
    },
    {
      question: 'Will I maintain control of my account?',
      answer:
        'Absolutely. You always maintain full ownership and control of your account. We work as your management team and advisor, but all final decisions are yours. You can access your account at any time and review all our activities.',
    },
    {
      question: 'How do you protect my privacy?',
      answer:
        'Privacy is our top priority. We use industry-leading security measures, sign strict NDAs, and never share your personal information. All team members are thoroughly vetted and trained on privacy protocols. We also offer DMCA protection services.',
    },
    {
      question: 'What makes Nuvia Agency different?',
      answer:
        'We combine years of experience in digital marketing, content creation, and financial planning. Unlike agencies that treat all creators the same, we develop personalized strategies based on your unique goals, strengths, and audience. Plus, our commission-based model means we only win when you win.',
    },
    {
      question: 'How does the onboarding process work?',
      answer:
        'First, we have a free consultation to understand your goals and situation. If we are a good fit, we will create a custom strategy and get you set up. The entire process typically takes 1-2 weeks, and you will be assigned a dedicated account manager.',
    },
    {
      question: 'Can I cancel at any time?',
      answer:
        'Yes. While we recommend at least 90 days to see meaningful results, you can cancel at any time with 30 days notice. We believe in earning your business every day through results and excellent service.',
    },
    {
      question: 'Do you work with male creators?',
      answer:
        'Yes! We work with creators of all genders and niches. Our strategies are customized to each creator regardless of their demographic or content type.',
    },
    {
      question: 'How involved do I need to be?',
      answer:
        'You set the level of involvement. Some creators prefer to be very hands-on, while others let us handle everything except content creation. We adapt to your preference and will never pressure you to do more than you are comfortable with.',
    },
    {
      question: 'What kind of content support do you provide?',
      answer:
        'We provide content strategy, planning, and scheduling guidance. While we do not create content for you, we help you understand what performs best, when to post, how to diversify your content, and how to maximize engagement.',
    },
  ];

  const categories = [
    { name: 'Getting Started', count: 4 },
    { name: 'Pricing & Fees', count: 2 },
    { name: 'Privacy & Security', count: 2 },
    { name: 'Services & Support', count: 4 },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.08),_transparent_58%)]" />
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-center mb-12"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-[0.3em] text-amber-300/70 mb-4"
            >
              Clear, calm, honest
            </motion.p>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked <span className="text-amber-400">Questions</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl text-gray-300">
              Find answers to common questions about our services
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center mb-10"
          >
            {categories.map((category) => (
              <motion.div
                key={category.name}
                variants={itemVariants}
                className="px-4 py-2 rounded-full border border-amber-300/20 text-amber-300/80 text-sm bg-black/40"
              >
                {category.name} • {category.count}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <Card className="bg-gray-900/50 border-gray-800 p-8 backdrop-blur-sm">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border-gray-800"
                  >
                    <AccordionTrigger className="text-left text-white hover:text-amber-400 transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-amber-300/10 to-rose-300/10 rounded-2xl p-12 backdrop-blur-sm border border-amber-300/20"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-white mb-4">
              Still have questions?
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-300 mb-8">
              Our team is here to help. Get in touch and we will respond within 24
              hours.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-300 hover:bg-amber-400 text-black px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block"
              >
                Contact Us
              </a>
              <a
                href="mailto:claraofm015@gmail.com"
                className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block border border-gray-700"
              >
                Email Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
