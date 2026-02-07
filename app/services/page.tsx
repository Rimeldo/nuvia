'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  BarChart,
  MessageSquare,
  Camera,
  DollarSign,
  Megaphone,
  PieChart,
  Shield,
  Headphones,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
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
  const services = [
    {
      icon: BarChart,
      title: 'Account Management',
      description:
        'Complete account oversight including daily operations, subscriber interactions, and performance monitoring.',
      features: [
        'Daily account monitoring',
        'Subscriber engagement',
        'Content scheduling',
        'Performance analytics',
      ],
    },
    {
      icon: Megaphone,
      title: 'Marketing & Promotion',
      description:
        'Strategic marketing campaigns to grow your audience and increase visibility across platforms.',
      features: [
        'Social media management',
        'Influencer collaborations',
        'Paid advertising campaigns',
        'Brand partnerships',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Fan Communication',
      description:
        'Professional chat management to engage with your subscribers and maximize retention.',
      features: [
        '24/7 message management',
        'Custom chat strategies',
        'PPV messaging',
        'Relationship building',
      ],
    },
    {
      icon: Camera,
      title: 'Content Strategy',
      description:
        'Expert guidance on content creation, planning, and optimization for maximum engagement.',
      features: [
        'Content calendar planning',
        'Trending topic analysis',
        'Creative direction',
        'Quality optimization',
      ],
    },
    {
      icon: DollarSign,
      title: 'Revenue Optimization',
      description:
        'Advanced strategies to maximize your earnings through multiple revenue streams.',
      features: [
        'Pricing strategies',
        'PPV optimization',
        'Tip maximization',
        'Custom content sales',
      ],
    },
    {
      icon: PieChart,
      title: 'Financial Management',
      description:
        'Professional financial planning and tax assistance to help you build long-term wealth.',
      features: [
        'Tax planning & preparation',
        'Investment guidance',
        'Savings strategies',
        'Financial reporting',
      ],
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description:
        'Comprehensive protection measures to keep your account and personal information secure.',
      features: [
        'Account security',
        'DMCA protection',
        'Content monitoring',
        'Privacy consultation',
      ],
    },
    {
      icon: Headphones,
      title: 'Dedicated Support',
      description:
        '24/7 access to our experienced team for any questions or assistance you need.',
      features: [
        'Personal account manager',
        '24/7 availability',
        'Strategy consultations',
        'Technical support',
      ],
    },
  ];

  const packages = [
    {
      name: 'Starter',
      price: '15%',
      description: 'Perfect for creators just getting started',
      features: [
        'Basic account management',
        'Social media promotion',
        'Chat management (12 hours)',
        'Monthly performance reports',
        'Email support',
      ],
    },
    {
      name: 'Professional',
      price: '20%',
      description: 'Comprehensive management for growing creators',
      features: [
        'Full account management',
        'Advanced marketing campaigns',
        'Chat management (24/7)',
        'Content strategy & planning',
        'Weekly performance reviews',
        'Priority support',
        'Financial guidance',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: 'Custom',
      description: 'White-glove service for top-tier creators',
      features: [
        'All Professional features',
        'Dedicated account manager',
        'Personal branding services',
        'Advanced financial planning',
        'Legal consultation',
        'Custom strategy development',
        'VIP support line',
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.08),_transparent_58%)]" />
      <motion.div
        className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
        animate={{ x: [0, 30, -10], y: [0, -20, 10], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, ease: 'easeInOut', repeat: Infinity }}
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
              Full-service, low-noise
            </motion.p>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-400">Services</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl text-gray-300 max-w-3xl mx-auto">
              We handle the business, you keep the spotlight. A calm, capable team
              built around your goals.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 hover:border-amber-300/50 transition-all duration-300 h-full backdrop-blur-sm group">
                  <CardHeader>
                    <div className="bg-amber-300/10 w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-300/20 transition-colors">
                      <service.icon className="text-amber-400" size={28} />
                    </div>
                    <CardTitle className="text-2xl text-white">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          className="flex items-start"
                        >
                          <div className="bg-amber-300/20 rounded-full w-1.5 h-1.5 mt-2 mr-2 flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-12"
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold text-white text-center mb-4">
              Choose Your Package
            </motion.h2>
            <motion.p variants={itemVariants} className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
              Select the management package that best fits your needs. All packages
              are commission-based with no upfront fees.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={`backdrop-blur-sm h-full flex flex-col ${
                    pkg.popular
                      ? 'bg-gradient-to-b from-slate-300/20 to-gray-900/50 border-slate-300'
                      : 'bg-gray-900/50 border-gray-800'
                  }`}
                >
                  {pkg.popular && (
                    <div className="bg-slate-300 text-black text-center py-2 text-sm font-semibold rounded-t-lg">
                      MOST POPULAR
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-3xl text-white">{pkg.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-slate-400">
                        {pkg.price}
                      </span>
                      {pkg.price !== 'Custom' && (
                        <span className="text-gray-400 ml-2">commission</span>
                      )}
                    </div>
                    <p className="text-gray-400 mt-2">{pkg.description}</p>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <div className="bg-amber-300 rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-8"
                    >
                      <Button
                        className={`w-full py-6 rounded-full font-semibold transition-all duration-300 ${
                          pkg.popular
                            ? 'bg-amber-300 hover:bg-amber-400 text-black shadow-lg hover:shadow-amber-300/50'
                            : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                        }`}
                      >
                        Get Started
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-amber-300/10 to-rose-300/10 rounded-2xl p-12 backdrop-blur-sm border border-amber-300/20"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-white mb-4">
              Not sure which package is right for you?
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-300 mb-8">
              Book a free strategy call and we will design a custom plan.
            </motion.p>
            <motion.div variants={itemVariants}>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-amber-300 hover:bg-amber-400 text-black px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-amber-300/50">
                  Book a Call
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
