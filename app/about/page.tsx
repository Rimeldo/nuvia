'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Zap, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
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
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on measurable outcomes and sustainable growth for every creator.',
    },
    {
      icon: Heart,
      title: 'Creator-First',
      description: 'Your success and wellbeing are at the heart of everything we do.',
    },
    {
      icon: Shield,
      title: 'Privacy & Trust',
      description: 'We maintain the highest standards of confidentiality and professionalism.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Staying ahead with cutting-edge strategies and tools.',
    },
  ];

  const team = [
    {
      role: 'Management Team',
      description: 'Experienced professionals with years in digital content and creator economy.',
    },
    {
      role: 'Marketing Experts',
      description: 'Specialists in audience growth and engagement strategies.',
    },
    {
      role: 'Financial Advisors',
      description: 'Dedicated team to help you build and protect your wealth.',
    },
    {
      role: 'Support Staff',
      description: '24/7 available team ensuring smooth operations.',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.08),_transparent_60%)]" />
      <motion.div
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-rose-400/10 blur-3xl"
        animate={{ x: [0, -30, 10], y: [0, 20, -10], scale: [1, 1.15, 1] }}
        transition={{ duration: 16, ease: 'easeInOut', repeat: Infinity }}
      />
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-center mb-16"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-[0.3em] text-amber-300/70 mb-4"
            >
              Quiet luxury for creators
            </motion.p>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-amber-400">Nuvia Agency</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl text-gray-300 max-w-3xl mx-auto">
              We are a discreet, people-first management team helping creators
              grow with confidence, clarity, and long-term care.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div className="bg-gradient-to-br from-amber-300/20 to-amber-300/20 rounded-2xl p-8 backdrop-blur-sm border border-amber-300/20">
                <Eye className="text-amber-400 mb-4" size={48} />
                <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
                <p className="text-gray-300 text-lg">
                  To be the world's most trusted and successful OnlyFans management
                  agency, empowering creators to build sustainable, profitable
                  careers while maintaining their authenticity and wellbeing.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div className="bg-gradient-to-br from-amber-300/20 to-amber-300/20 rounded-2xl p-8 backdrop-blur-sm border border-amber-300/20">
                <Target className="text-amber-400 mb-4" size={48} />
                <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
                <p className="text-gray-300 text-lg">
                  To provide comprehensive, professional management services that
                  allow creators to focus on their content while we handle the
                  business, marketing, and growth strategies.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Our Story
            </h2>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded in 2020, Nuvia Agency was born from a simple observation:
                talented creators were struggling to balance content creation with
                the complex business side of OnlyFans. Our founders, with backgrounds
                in digital marketing, financial planning, and content management,
                came together to create a solution.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Today, we manage over 500 creators, helping them generate over $50
                million in revenue. Our success comes from treating each creator as
                a unique business, developing personalized strategies that align with
                their goals, values, and audience.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We believe in building long-term partnerships based on trust,
                transparency, and mutual success. When our creators win, we win.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-20"
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-amber-300/10 via-black/40 to-rose-300/10 rounded-2xl p-10 border border-amber-300/20 backdrop-blur-sm"
            >
              <h2 className="text-3xl font-bold text-white mb-4">A note from the team</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                We work with a small roster by design. It lets us stay human, stay
                available, and build a relationship that feels personal, not transactional.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gray-900/50 border-gray-800 hover:border-amber-300/50 transition-all duration-300 h-full backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="bg-amber-300/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                        <value.icon className="text-amber-400" size={28} />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-400">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-800 hover:border-rose-500/50 transition-all duration-300 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <Users className="text-rose-500 mb-4" size={36} />
                      <h3 className="text-2xl font-semibold text-white mb-3">
                        {member.role}
                      </h3>
                      <p className="text-gray-400">{member.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
