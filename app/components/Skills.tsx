'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Shield, Terminal, Lock } from 'lucide-react';
import { useState } from 'react';

const devSkills = [
  { name: 'React.js', level: 85, color: 'from-blue-500 to-cyan-400' },
  { name: 'Next.js', level: 80, color: 'from-gray-700 to-gray-900' },
  { name: 'Tailwind CSS', level: 88, color: 'from-cyan-500 to-blue-400' },
  { name: 'JavaScript/TypeScript', level: 83, color: 'from-yellow-400 to-orange-400' },
  { name: 'Python', level: 82, color: 'from-yellow-500 to-yellow-600' },
  { name: 'Java', level: 78, color: 'from-orange-500 to-red-500' },
  { name: 'Node.js', level: 80, color: 'from-green-600 to-green-400' },
  { name: 'MongoDB', level: 75, color: 'from-green-500 to-emerald-600' },
];

const securitySkills = [
  { name: 'Bash Scripting', level: 75, color: 'from-green-500 to-emerald-600' },
  { name: 'Linux Administration', level: 80, color: 'from-yellow-600 to-orange-500' },
  { name: 'Network Security', level: 70, color: 'from-blue-600 to-cyan-500' },
  { name: 'Web Security', level: 72, color: 'from-red-500 to-pink-500' },
  { name: 'OWASP Top 10', level: 75, color: 'from-purple-500 to-pink-500' },
  { name: 'Penetration Testing', level: 68, color: 'from-red-600 to-orange-500' },
  { name: 'Security Tools', level: 70, color: 'from-cyan-500 to-blue-600' },
  { name: 'Vulnerability Assessment', level: 72, color: 'from-indigo-500 to-purple-500' },
];

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState<'dev' | 'security' | 'all'>('all');

  const displaySkills = activeTab === 'dev' ? devSkills : activeTab === 'security' ? securitySkills : [...devSkills, ...securitySkills];

  return (
    <section id="skills" className="section relative overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-blue-950/10 to-transparent"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <div className="w-24 h-1.5 bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 mx-auto rounded-full mb-5"></div>
          <p className="text-gray-400 text-lg">Development & Security Expertise</p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <button
            onClick={() => setActiveTab('all')}
            className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-3 text-sm uppercase tracking-wider ${
              activeTab === 'all'
                ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30'
                : 'card-elevated text-gray-300 hover:text-white'
            }`}
          >
            <Code2 size={20} />
            <Shield size={20} />
            All Skills
          </button>
          <button
            onClick={() => setActiveTab('dev')}
            className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-3 text-sm uppercase tracking-wider ${
              activeTab === 'dev'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'card-elevated text-gray-300 hover:text-white'
            }`}
          >
            <Code2 size={20} />
            Development
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-3 text-sm uppercase tracking-wider ${
              activeTab === 'security'
                ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                : 'card-elevated text-gray-300 hover:text-white'
            }`}
          >
            <Shield size={20} />
            Security
          </button>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {displaySkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="card-elevated p-6 group"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2.5 text-white group-hover:text-cyan-400 transition-colors">
                  {devSkills.some(s => s.name === skill.name) && <Code2 size={18} className="text-blue-400" />}
                  {securitySkills.some(s => s.name === skill.name) && <Shield size={18} className="text-green-400" />}
                  {skill.name}
                </h3>
                <span className="text-gray-400 font-mono text-base font-semibold">{skill.level}%</span>
              </div>
              <div className="relative h-3 bg-gray-800/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.5, delay: index * 0.05 + 0.3, ease: 'easeOut' }}
                  className={`absolute top-0 left-0 h-full bg-linear-to-r ${skill.color} rounded-full relative shadow-lg`}
                >
                  <div className="absolute inset-0 bg-white/10"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/30 blur-sm"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools/Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Dev Tools */}
          <div className="card-elevated p-8 group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                <Terminal size={24} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Dev Tools</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Git', 'Docker', 'VS Code', 'Postman', 'Firebase', 'Vercel'].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-sm font-medium hover:bg-blue-500/20 hover:border-blue-400/50 hover:scale-105 transition-all cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Security Tools */}
          <div className="card-elevated p-8 group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
                <Lock size={24} className="text-green-400" />
              </div>
              <h3 className="text-2xl font-bold">Security Tools</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Burp Suite', 'Nmap', 'Metasploit', 'Wireshark', 'OWASP ZAP', 'Kali Linux'].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2.5 bg-green-500/10 border border-green-500/30 rounded-xl text-sm font-medium hover:bg-green-500/20 hover:border-green-400/50 hover:scale-105 transition-all cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
