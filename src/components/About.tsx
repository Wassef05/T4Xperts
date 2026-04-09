import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarCheck, Clock, Users } from 'lucide-react';
import { useLang } from '../i18n/translations';

const icons = [
  <CalendarCheck size={24} className="text-primary" />,
  <Users size={24} className="text-primary" />,
  <Clock size={24} className="text-primary" />,
];

export default function About() {
  const { t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const fadeUp = (i: number) => ({
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6 },
    },
  });

  return (
    <section id="about" className="section-padding bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center" ref={ref}>
          {/* Left: Text */}
          <div>
            <motion.p
              className="section-label mb-3"
              variants={fadeUp(0)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {t.about.label}
            </motion.p>
            <motion.h2
              className="font-playfair text-4xl lg:text-5xl text-dark leading-tight mb-6"
              variants={fadeUp(1)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {t.about.title}
            </motion.h2>
            <motion.p
              className="font-inter text-text-main leading-relaxed text-lg mb-4"
              variants={fadeUp(2)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {t.about.p1}
            </motion.p>
            <motion.p
              className="font-inter text-text-main/70 leading-relaxed mb-8"
              variants={fadeUp(3)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {t.about.p2}
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8 border-t border-primary-light"
              variants={fadeUp(4)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {[t.about.stat1, t.about.stat2, t.about.stat3].map((stat) => (
                <div key={stat.label}>
                  <p className="font-playfair text-3xl text-primary font-bold">{stat.value}</p>
                  <p className="font-outfit text-xs text-text-main/60 mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Cards */}
          <div className="space-y-5">
            {t.about.cards.map((item, i) => (
              <motion.div
                key={item.title}
                className="card p-6 flex gap-5 items-start"
                variants={fadeUp(i + 2)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {icons[i]}
                </div>
                <div>
                  <h3 className="font-outfit font-semibold text-dark text-base mb-1">{item.title}</h3>
                  <p className="font-inter text-text-main/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
