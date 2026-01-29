"use client"
import { useLang } from '../hooks/use-lang'

const translations: Record<string, any> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      faq: 'FAQ',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
    },
    cta: {
      getStarted: 'Get Started',
      startJourney: 'Start Your Journey',
      getStartedToday: 'Get Started Today',
    },
    home: {
      title: 'Elevate Your OnlyFans Career',
      subtitle: 'Join the premier management agency that helps creators maximize their potential and build sustainable, profitable careers.',
      whyTitle: 'Why Choose Nuvia Agency?',
      whyDesc: 'We provide comprehensive management services to help you succeed',
      readyTitle: 'Ready to Transform Your Career?',
      readyDesc: 'Join hundreds of successful creators who trust Nuvia Agency to manage and grow their OnlyFans business.',
    },
    feature: [
      { title: 'Revenue Growth', description: 'Proven strategies to maximize your earnings and scale your content business.' },
      { title: 'Audience Building', description: 'Expert marketing to help you reach and engage your target audience.' },
      { title: 'Time Management', description: 'Focus on content creation while we handle the business side.' },
      { title: 'Privacy & Security', description: 'Professional account management with your privacy as priority.' },
      { title: 'Expert Support', description: '24/7 dedicated team to help you succeed at every step.' },
      { title: 'Financial Planning', description: 'Smart financial strategies for long-term wealth building.' },
    ],
    stats: [
      { value: '500+', label: 'Active Creators' },
      { value: '$50M+', label: 'Revenue Generated' },
      { value: '98%', label: 'Client Satisfaction' },
      { value: '24/7', label: 'Support Available' },
    ],
    privacy: {
      title: 'Privacy Policy',
      p1: 'Our privacy policy explains how we collect and use your data.',
      p2: 'If you have questions, please contact us via the form.',
    },
    terms: {
      title: 'Terms of Service',
      p1: 'These terms describe acceptable use of our services.',
      p2: 'By using the site you agree to these terms.',
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Acerca',
      services: 'Servicios',
      faq: 'FAQ',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
    },
    cta: {
      getStarted: 'Comenzar',
      startJourney: 'Comienza Tu Viaje',
      getStartedToday: 'Comenzar Hoy',
    },
    home: {
      title: 'Eleva Tu Carrera en OnlyFans',
      subtitle: 'Únete a la agencia líder que ayuda a creadores a maximizar su potencial y construir carreras rentables y sostenibles.',
      whyTitle: '¿Por qué elegir Nuvia Agency?',
      whyDesc: 'Ofrecemos servicios de gestión integrales para ayudarte a tener éxito',
      readyTitle: '¿Listo para transformar tu carrera?',
      readyDesc: 'Únete a cientos de creadores exitosos que confían en Nuvia Agency para gestionar y hacer crecer su negocio en OnlyFans.',
    },
    feature: [
      { title: 'Crecimiento de Ingresos', description: 'Estrategias comprobadas para maximizar tus ganancias y escalar tu negocio de contenido.' },
      { title: 'Construcción de Audiencia', description: 'Marketing experto para ayudarte a alcanzar y comprometer a tu audiencia objetivo.' },
      { title: 'Gestión del Tiempo', description: 'Concéntrate en crear contenido mientras manejamos el lado comercial.' },
      { title: 'Privacidad y Seguridad', description: 'Gestión profesional de cuentas con tu privacidad como prioridad.' },
      { title: 'Soporte Experto', description: 'Equipo dedicado 24/7 para ayudarte en cada paso.' },
      { title: 'Planificación Financiera', description: 'Estrategias financieras inteligentes para construir riqueza a largo plazo.' },
    ],
    stats: [
      { value: '500+', label: 'Creadores Activos' },
      { value: '$50M+', label: 'Ingresos Generados' },
      { value: '98%', label: 'Satisfacción de Clientes' },
      { value: '24/7', label: 'Soporte Disponible' },
    ],
    privacy: {
      title: 'Política de Privacidad',
      p1: 'Nuestra política de privacidad explica cómo recogemos y usamos sus datos.',
      p2: 'Si tiene preguntas, por favor contáctenos vía el formulario.',
    },
    terms: {
      title: 'Términos del Servicio',
      p1: 'Estos términos describen el uso aceptable de nuestros servicios.',
      p2: 'Al utilizar el sitio, acepta estos términos.',
    }
  }
}

export function useT() {
  const { lang } = useLang()
  return function t(path: string) {
    const segs = path.split('.')
    let cur: any = translations[lang] || translations['en']
    for (const s of segs) {
      if (cur == null) return path
      cur = cur[s]
    }
    return typeof cur === 'string' ? cur : path
  }
}
