import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, UserCheck, FileText, BookOpen, Award, HandHeart } from 'lucide-react';
import { useLang } from '../i18n/translations';

const stepIcons = [
  <Search size={24} />,
  <UserCheck size={24} />,
  <FileText size={24} />,
  <BookOpen size={24} />,
  <Award size={24} />,
  <HandHeart size={24} />,
];

const stepNumbers = ['01', '02', '03', '04', '05', '06'];

export default function Process() {
  const { t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="process" className="section-padding bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" ref={ref}>
          <motion.p
            className="section-label mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {t.process.label}
          </motion.p>
          <motion.h2
            className="font-playfair text-4xl lg:text-5xl text-dark"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.process.title}
          </motion.h2>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-px bg-primary-light z-0" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4 relative z-10">
            {t.process.steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.55 }}
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-bg-alt border-2 border-primary-light flex flex-col items-center justify-center shadow-card">
                    <div className="text-primary mb-1">{stepIcons[i]}</div>
                    <span className="font-outfit text-[10px] font-semibold text-primary/60 uppercase tracking-wide">
                      Step {stepNumbers[i]}
                    </span>
                  </div>
                </div>
                <h3 className="font-outfit font-semibold text-dark text-sm mb-2 leading-tight">{step.title}</h3>
                <p className="font-inter text-text-main/60 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <p className="font-inter text-text-main/60 mb-6">{t.process.readyCopy}</p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
          >
            {t.process.ctaStart}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
