'use client'

import { motion } from 'framer-motion'
import { Code2, Smartphone, Zap, Heart, GraduationCap, Award } from 'lucide-react'
import Image from 'next/image'

export default function About() {
  const features = [
    {
      icon: Code2,
      title: 'Performance Optimization',
      description: 'Reduced app launch time from 5 seconds to under 1 second using Xcode Instruments and architectural improvements.',
    },
    {
      icon: Smartphone,
      title: 'SwiftUI & UIKit',
      description: 'Expert in both SwiftUI and UIKit, seamlessly integrating them using UIHostingController and UIViewRepresentable.',
    },
    {
      icon: Zap,
      title: 'Real-time Features',
      description: 'Implemented real-time communication using Socket.IO for live lesson status updates and chat features.',
    },
    {
      icon: Heart,
      title: 'Agile Development',
      description: 'Collaborating in Agile environments, contributing to sprint planning, stand-ups, and code reviews.',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Passionate iOS developer dedicated to creating exceptional mobile experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-effect rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="text-2xl font-bold mb-4 text-gradient">My Journey</h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              iOS Developer with a Bachelor&apos;s degree in Information Technology, magna cum laude from 
              Mindanao State University - Iligan Institute of Technology. Started as a Web Developer 
              at Forty Degrees Celsius Inc. before transitioning into iOS development.
            </p>
            <p className="text-white/80 mb-4 leading-relaxed">
              Currently working on NativeCamp, a globally recognized platform for online English education. 
              I&apos;ve successfully reduced app launch time from 5 seconds to under 1 second and converted 
              UIKit-based features to SwiftUI, improving maintainability and development speed.
            </p>
            <p className="text-white/80 leading-relaxed">
              Passionate about building clean, user-friendly mobile applications and continuously growing 
              in iOS technologies and modern development practices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center md:items-start"
          >
            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden mb-6 ring-4 ring-cyan-500/30 ring-offset-4 ring-offset-slate-900">
              <Image
                src="/images/Kyle-2.jpg"
                alt="Kyle Villanueva"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass-effect rounded-xl p-6 card-hover"
                >
                  <feature.icon className="w-8 h-8 text-cyan-400 mb-4" />
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-white/70">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-effect rounded-2xl p-8 mt-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-6 h-6 text-cyan-400" />
            <h3 className="text-2xl font-bold text-gradient">Education</h3>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h4 className="text-xl font-semibold text-white mb-1">
                Mindanao State University - Iligan Institute of Technology
              </h4>
              <p className="text-white/80 mb-2">
                Bachelor of Science in Information Technology
              </p>
              <p className="text-white/60 text-sm">
                Major in Database • 2019 - 2023
              </p>
            </div>
            <div className="flex items-center gap-2 text-cyan-400">
              <Award className="w-5 h-5" />
              <span className="font-semibold">Magna Cum Laude</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
