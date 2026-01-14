'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: 'Funverse',
    description: 'A collection of classic games including Tic Tac Toe and Rock Paper Scissors, built with modern web technologies.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://funverse.netlify.app/',
    githubUrl: 'https://github.com/navneeth31',
  },
  {
    title: 'Placement Guidance',
    description: 'A comprehensive website for a charitable trust, featuring donation management and event organization capabilities.',
    image: 'https://www.noblewomenscollege.edu.in/source/Files/PDF/Students%20Zone/Career%20Gudance.jpg',
    tags: ['React', 'Tailwind CSS', 'Firebase'],
    liveUrl: 'https://placement-guidance.onrender.com/',
    githubUrl: 'https://github.com/navneeth31',
  },
  {
    title: 'Mission Manifest',
    description: 'A feature-rich to-do list application with advanced task management and organization features.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'CSS', 'MongoDB'],
    liveUrl: 'https://missionmanifest.netlify.app/',
    githubUrl: 'https://github.com/navneeth31',
  },
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section relative overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 mx-auto rounded-full mb-5"></div>
          <p className="text-gray-400 text-lg">Building solutions that matter</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-linear-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative card-elevated overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredIndex === index ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent"></div>
                  
                  {/* Overlay on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center gap-5"
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn p-4 bg-blue-600 hover:bg-blue-700 rounded-xl hover:scale-110 transition-all shadow-lg hover:shadow-blue-500/50"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={26} className="group-hover/btn:rotate-12 transition-transform" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn p-4 bg-gray-700 hover:bg-gray-600 rounded-xl hover:scale-110 transition-all shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={26} className="group-hover/btn:rotate-12 transition-transform" />
                    </a>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-blue-400 group-hover:via-cyan-400 group-hover:to-green-400 transition-all">{project.title}</h3>
                  <p className="text-gray-400 mb-5 leading-relaxed line-clamp-3">{project.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 text-sm font-medium bg-blue-500/10 border border-blue-500/30 rounded-lg hover:bg-blue-500/20 hover:border-blue-400/50 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
