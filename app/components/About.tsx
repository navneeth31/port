'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Smartphone, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Full Stack Development',
    description: 'Building scalable web applications with React, Next.js, Java, and Python',
  },
  {
    icon: Smartphone,
    title: 'Security-First Approach',
    description: 'Implementing secure coding practices and vulnerability assessments',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Learning',
    description: 'Staying updated with latest development trends and security practices',
  },
];

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="section relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Where code meets security
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {/* Large Story Card - Spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 card-elevated p-10 spotlight"
          >
            <div className="space-y-5">
              <h3 className="text-3xl font-bold mb-6">
                Hey there! I&apos;m <span className="gradient-text">Navneeth Kumar</span>
              </h3>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                where <span className="text-blue-400 font-semibold">code meets security</span>. 
                I don&apos;t just build applications—I build <span className="text-green-400 font-semibold">secure</span> applications.
              </p>
              
              <p className="text-base text-gray-400 leading-relaxed">
                My journey bridges two worlds: crafting elegant <span className="text-blue-400 font-medium">full-stack solutions</span> with 
                React, Java, and Python, while maintaining a security-first mindset inspired by my passion for 
                <span className="text-green-400 font-medium"> cybersecurity</span>.
              </p>
              
              <p className="text-base text-gray-400 leading-relaxed">
                I believe the best developers think like hackers—understanding vulnerabilities 
                to build better defenses. Every line of code I write is an opportunity to create 
                something both <span className="text-cyan-400 font-medium">innovative</span> and 
                <span className="text-green-400 font-medium"> secure</span>.
              </p>
            </div>
          </motion.div>

          {/* Feature Cards */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className={`card-elevated p-8 group spotlight ${index === 0 ? 'lg:col-span-1' : ''}`}
            >
              <div className="space-y-5">
                {/* Icon with gradient background */}
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-cyan-500 to-green-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
                  <div className="relative p-5 bg-linear-to-br from-blue-500/80 via-cyan-500/80 to-green-500/80 rounded-2xl">
                    <feature.icon size={32} className="text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
