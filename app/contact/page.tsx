'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'claraofm015@gmail.com',
      link: 'mailto:claraofm015@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Los Angeles, CA',
      link: null,
    },
    {
      icon: Clock,
      title: 'Support Hours',
      content: '24/7 Available',
      link: null,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center">
      <div className="text-center p-12">
        <h1 className="text-4xl font-bold text-white mb-4">Page masquée</h1>
        <p className="text-gray-300 mb-6">La page de contact est temporairement masquée. Je vérifierai si je souhaite la remettre en ligne.</p>
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-slate-300 hover:bg-slate-400 text-black px-6 py-3 rounded-full font-semibold"
        >
          Contacter via le formulaire
        </a>
      </div>
    </main>
  );
}
