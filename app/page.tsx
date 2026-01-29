'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  Award,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const t = (key: string) => {
    const map: Record<string, string> = {
      'home.title': 'Elevate Your OnlyFans Career',
      'home.subtitle':
        'We manage your account, grow your audience, and maximize revenue.',
      'cta.startJourney': 'Start Your Journey',
      'cta.getStartedToday': 'Get Started Today',
      'home.whyTitle': 'Why Nuvia',
      'home.whyDesc':
        'We combine marketing, management and monetization strategies tailored to creators.',
      'home.readyTitle': 'Ready to grow?',
      'home.readyDesc':
        'Join creators who scaled with our dedicated support and strategy.',
    };
    return map[key] || '';
  };

  const stats = [
    { value: '500+', label: 'Active Creators' },
    { value: '$50M+', label: 'Revenue Generated' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support Available' },
  ];

  const features = [
    {
      icon: TrendingUp,
      title: 'Revenue Growth',
      description:
        'Proven strategies to maximize your earnings and scale your content business.',
    },
    {
      icon: Users,
      title: 'Audience Building',
      description:
        'Expert marketing to help you reach and engage your target audience.',
    },
    {
      icon: Clock,
      title: 'Time Management',
      description:
        'Focus on content creation while we handle the business side.',
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description:
        'Professional account management with your privacy as priority.',
    },
    {
      icon: Award,
      title: 'Expert Support',
      description:
        '24/7 dedicated team to help you succeed at every step.',
    },
    {
      icon: DollarSign,
      title: 'Financial Planning',
      description:
        'Smart financial strategies for long-term wealth building.',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-300/10 to-amber-300/10" />

        <div className="relative text-center max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HomeHero t={t} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            {t('home.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-amber-300 text-black px-8 py-6 text-lg rounded-full hover:bg-amber-400">
                {t('cta.startJourney')}
              </Button>
            </a>

            <Link href="/services">
              <Button
                variant="outline"
                className="border-2 border-amber-300 text-amber-400 px-8 py-6 text-lg rounded-full hover:bg-amber-300 hover:text-black"
              >
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-amber-400">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t('home.whyTitle')}
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {t('home.whyDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 h-full">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-full bg-amber-300/10 flex items-center justify-center mb-4">
                      <feature.icon className="text-amber-400" size={28} />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function HomeHero({ t }: { t: (k: string) => string }) {
  return (
    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
      {t('home.title')}
    </h1>
  );
}