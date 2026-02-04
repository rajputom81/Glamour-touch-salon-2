import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Statistics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { value: 15, suffix: '+', label: 'Years Experience' },
    { value: 5000, suffix: '+', label: 'Happy Clients' },
    { value: 25, suffix: '+', label: 'Services Offered' },
    { value: 100, suffix: '%', label: 'Satisfaction Rate' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Counter = ({ target, suffix }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
      <span className="text-5xl md:text-6xl font-black text-gold tracking-tight">
        {count}{suffix}
      </span>
    );
  };

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-offwhite border-y border-gold/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="mb-4">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] group-hover:text-gold transition-colors duration-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;