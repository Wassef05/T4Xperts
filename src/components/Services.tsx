import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wrench, HeartPulse, UtensilsCrossed } from 'lucide-react';
import { useLang } from '../i18n/translations';

const serviceIcons = [
  <Wrench size={20} className="text-primary" />,
  <HeartPulse size={20} className="text-primary" />,
  <UtensilsCrossed size={20} className="text-primary" />,
];

const serviceImages = [
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80&fit=crop',
    alt: 'Skilled craftsman at work',
  },
  {
    src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&fit=crop',
    alt: 'Professional nurse smiling',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80&fit=crop',
    alt: 'Hospitality professional in restaurant',
  },
];

function ServiceImage({ src, alt, icon }: { src: string; alt: string; icon: React.ReactNode }) {
  return (
    <div className="relative w-full h-52 overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Subtle dark overlay max 35% opacity */}
      <div className="absolute inset-0 bg-dark/30" />
      {/* Bronze gradient bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/25 to-transparent" />
      {/* Icon badge */}
      <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/90 flex items-center justify-center shadow-md">
        {icon}
      </div>
    </div>
  );
}

export default function Services() {
  const { t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" ref={ref}>
          <motion.p
            className="section-label mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {t.services.label}
          </motion.p>
          <motion.h2
            className="font-playfair text-4xl lg:text-5xl text-dark"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.services.title}
          </motion.h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {t.services.items.map((service, i) => (
            <motion.div
              key={i}
              className="card overflow-hidden group"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.18 + 0.2, duration: 0.65 }}
            >
              {/* Asymmetric image */}
              <div className="overflow-hidden m-5 rounded-[40px_30px_0_30px] border-2 border-primary">
                <ServiceImage
                  src={serviceImages[i].src}
                  alt={serviceImages[i].alt}
                  icon={serviceIcons[i]}
                />
              </div>

              <div className="px-6 pb-8">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-outfit font-semibold text-dark text-xl">{service.title}</h3>
                </div>
                <p className="font-inter text-text-main/70 text-sm leading-relaxed">{service.desc}</p>
                <button
                  onClick={() => {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-6 inline-flex items-center gap-2 font-outfit text-sm text-primary font-semibold hover:gap-3 transition-all duration-200"
                >
                  {service.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
