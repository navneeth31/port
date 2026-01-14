/* eslint-disable @next/next/no-img-element */
'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Stars, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ChevronDown, Twitter, Terminal, Shield, Code2, Lock } from 'lucide-react';
import { useRef, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';

// Floating Code Block
function CodeBlock({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime()) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <meshStandardMaterial 
          color="#10b981" 
          metalness={0.6} 
          roughness={0.3}
          emissive="#10b981"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// Security Shield
function SecurityShield({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.3;
      meshRef.current.position.y = position[1] + Math.cos(state.clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.7]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#3b82f6"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Network Nodes
function NetworkNode({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={3} rotationIntensity={0} floatIntensity={0.5}>
      <mesh position={position}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial 
          color="#06b6d4" 
          emissive="#06b6d4"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

// Connection Lines between nodes
function ConnectionLine({ start, end }: { start: [number, number, number], end: [number, number, number] }) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
  
  return (
    <primitive object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: "#06b6d4", opacity: 0.3, transparent: true }))} />
  );
}

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background: Dev + Security Elements */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, 0, -5]} intensity={0.5} color="#3b82f6" />
          <pointLight position={[10, 0, -5]} intensity={0.5} color="#10b981" />
          
          {/* Stars background */}
          <Stars radius={100} depth={50} count={2000} factor={3} saturation={0} fade speed={1} />
          
          {/* Code blocks (Developer) */}
          <CodeBlock position={[-3, 1, -3]} />
          <CodeBlock position={[-2.5, -1, -4]} />
          <CodeBlock position={[3, 0.5, -3.5]} />
          
          {/* Security Shields */}
          <SecurityShield position={[2.5, -1.5, -3]} />
          <SecurityShield position={[-3.5, -0.5, -4]} />
          
          {/* Network Nodes */}
          <NetworkNode position={[-2, 2, -2]} />
          <NetworkNode position={[2, 2, -2]} />
          <NetworkNode position={[0, -2, -2]} />
          <NetworkNode position={[-1, 0, -1]} />
          <NetworkNode position={[1, 0, -1]} />
          
          {/* Connection lines */}
          <ConnectionLine start={[-2, 2, -2]} end={[0, -2, -2]} />
          <ConnectionLine start={[2, 2, -2]} end={[0, -2, -2]} />
          <ConnectionLine start={[-1, 0, -1]} end={[1, 0, -1]} />
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0a0a0f]/70 to-[#0a0a0f] z-1" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 flex justify-center lg:justify-start"
            >
              <div className="relative group">
                {/* Glowing ring effect */}
                <div className="absolute -inset-4 bg-linear-to-r from-blue-600 via-cyan-500 to-green-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 animate-pulse"></div>
                
                {/* Profile image */}
                <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-white/5 shadow-2xl">
                  <img 
                    src="/navneeth.png" 
                    alt="Navneeth Kumar" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-blue-600/20 to-transparent"></div>
                </div>
              </div>
            </motion.div>

            {/* Right: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2 text-center lg:text-left"
            >
              {/* Role badges */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
              >
                <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm font-medium flex items-center gap-2">
                  <Code2 size={16} className="text-blue-400" />
                  Developer
                </span>
                <span className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-sm font-medium flex items-center gap-2">
                  <Shield size={16} className="text-green-400" />
                  Security
                </span>
              </motion.div>
              
              {/* Name */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                  <span className="text-white">Navneeth</span>
                  <br />
                  <span className="gradient-text">Kumar</span>
                </h1>
                <div className="inline-flex items-center gap-2 text-gray-400 text-lg font-mono">
                  <Terminal size={18} className="text-cyan-400" />
                  <span className="text-cyan-400">$</span> whoami
                </div>
              </motion.div>

              {/* Typing Animation */}
              <motion.div
                className="mb-8 text-2xl md:text-3xl font-medium min-h-[100px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <TypeAnimation
                  sequence={[
                    'Full Stack Developer',
                    2000,
                    'Security Enthusiast',
                    2000,
                    'Problem Solver',
                    2000,
                    'Building Secure Apps',
                    2000,
                  ]}
                  wrapper="div"
                  speed={50}
                  className="gradient-text"
                  repeat={Infinity}
                />
              </motion.div>

              <motion.p
                className="text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Crafting <span className="text-blue-400 font-semibold">scalable applications</span> while ensuring{' '}
                <span className="text-green-400 font-semibold">robust security</span>. 
                Passionate about clean code and ethical hacking.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10x"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <Button
                  onClick={() => scrollToSection('projects')}
                  size="lg"
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Code2 />
                  View Work
                </Button>
                
                <Button
                    onClick={() => scrollToSection('contact')}
                    variant="outline"
                    className="flex items-center gap-2 cursor-pointer"
                >
                  Get In Touch
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                className="flex gap-4 justify-center lg:justify-start items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                {[
                  { icon: Github, href: 'https://github.com/navneeth31', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/s-navneeth-kumar-4a04452a3/', label: 'LinkedIn' },
                  { icon: Twitter, href: 'https://x.com/Navneethh31', label: 'Twitter' },
                  { icon: Mail, href: 'mailto:navaneeth3103@gmail.com', label: 'Email' },
                ].map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="p-3 glass-strong rounded-lg hover:bg-blue-500/10 border border-blue-500/20 transition-all group"
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3 + index * 0.1 }}
                    whileHover={{ y: -3, scale: 1.05 }}
                  >
                    <social.icon size={20} className="group-hover:text-blue-400 transition-colors" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        onClick={() => scrollToSection('about')}
      >
        <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Scroll</span>
        <ChevronDown size={24} className="text-gray-500" />
      </motion.div>
    </section>
  );
}
