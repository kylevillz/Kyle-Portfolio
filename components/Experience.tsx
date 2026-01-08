'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, Building2 } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'iOS Developer',
      company: 'Forty Degrees Celsius Inc.',
      period: 'August 2024 - Present',
      location: 'NativeCamp Platform',
      achievements: [
        'Reduced app launch time from 5 seconds to under 1 second using Xcode Instruments and architectural refactoring',
        'Converted UIKit-based features to SwiftUI, improving maintainability and development speed',
        'Implemented real-time communication features using Socket.IO for live lesson status updates',
        'Integrated SwiftUI views into UIKit using UIHostingController and UIViewRepresentable',
        'Designed SwiftUI modals and popovers for language selection, mic permissions, and voice translation',
        'Collaborated in Agile environment, contributing to sprint planning, stand-ups, and code reviews',
      ],
    },
    {
      title: 'Web Developer',
      company: 'Forty Degrees Celsius Inc.',
      period: 'November 2023 - August 2024',
      location: 'NativeCamp Platform',
      achievements: [
        'Contributed to development and maintenance of NativeCamp, a large-scale online English education platform',
        'Built and optimized features using CakePHP, jQuery, and AJAX to improve responsiveness',
        'Implemented real-time communication features using Socket.IO for live chat and lesson status updates',
        'Worked on lesson reservation, user dashboard, and content delivery features',
        'Collaborated with cross-functional teams including QA, designers, and mobile app developers',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Professional journey in software development
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="glass-effect rounded-2xl p-8 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-5 h-5 text-blue-400" />
                    <h3 className="text-2xl font-bold text-gradient">{exp.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 mb-2">
                    <Building2 className="w-4 h-4" />
                    <span className="font-semibold">{exp.company}</span>
                    <span className="text-white/60">• {exp.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-white/60 mt-2 md:mt-0">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{exp.period}</span>
                </div>
              </div>
              
              <ul className="space-y-3 mt-6">
                {exp.achievements.map((achievement, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + idx * 0.1 }}
                    className="flex items-start gap-3 text-white/80"
                  >
                    <span className="text-blue-400 mt-1.5">▸</span>
                    <span className="leading-relaxed">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
