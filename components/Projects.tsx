'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Smartphone, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})

  const projects = [
    {
      title: 'NativeCamp iOS App',
      description: 'Developed and maintained native iOS features for NativeCamp, a globally recognized online English education platform. Reduced app launch time from 5 seconds to under 1 second.',
      detailedDescription: 'As an iOS Developer at Forty Degrees Celsius Inc., I worked on NativeCamp, a globally recognized platform for online English education. Key achievements include reducing app launch time from 5 seconds to under 1 second by identifying performance bottlenecks with Xcode Instruments and applying lazy view loading and architectural refactoring. I converted existing UIKit-based features such as the registration flow into SwiftUI, improving maintainability, UI consistency, and development speed. Implemented real-time communication features using Socket.IO, enabling live lesson status updates between students and teachers.',
      tech: ['Swift', 'SwiftUI', 'UIKit', 'Socket.IO'],
      gradient: 'from-blue-500 to-cyan-500',
      isWork: true,
      githubUrl: null,
      appStoreUrl: 'https://apps.apple.com/us/app/native-camp/id1039733719',
    },
    {
      title: 'Calculator-SwiftUI',
      description: 'A modern calculator app built with SwiftUI, featuring a clean interface and smooth animations.',
      detailedDescription: 'A fully functional calculator application built using SwiftUI. Features include basic arithmetic operations, a clean and modern UI design, smooth animations, and responsive layout. This project demonstrates proficiency in SwiftUI state management, view composition, and creating intuitive user interfaces.',
      tech: ['SwiftUI', 'Swift', 'State Management'],
      gradient: 'from-blue-500 to-cyan-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/Calculator-SwiftUI',
      imageUrls: ['/images/calculator-app.jpeg'],
    },
    {
      title: 'Document-Scanner-Swift',
      description: 'An iOS app for scanning and digitizing documents using device camera capabilities.',
      detailedDescription: 'A document scanning application that allows users to capture, enhance, and save documents using their device camera. Features include automatic edge detection, perspective correction, image enhancement, and PDF generation. Built with Swift and UIKit, demonstrating expertise in camera integration, image processing, and Core Image framework.',
      tech: ['Swift', 'UIKit', 'Core Image', 'AVFoundation'],
      gradient: 'from-orange-500 to-red-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/Document-Scanner',
      imageUrls: [
        '/images/Document-Scanner-1.jpeg',
        '/images/Document-Scanner-2.jpeg',
        '/images/Document-Scanner-3.jpeg',
      ],
    },
    {
      title: 'Notes-App-Swift',
      description: 'A note-taking application with rich text editing and organization features.',
      detailedDescription: 'A comprehensive notes application built with Swift and SwiftUI. Features include creating, editing, and deleting notes, rich text formatting, search functionality, and note organization. The app demonstrates proficiency in data persistence, user interface design, and implementing core iOS app features.',
      tech: ['SwiftUI', 'Swift', 'Core Data', 'Search'],
      gradient: 'from-green-500 to-teal-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/Notes-App',
      imageUrls: [
        '/images/Notes-1.jpeg',
        '/images/Notes-2.jpeg',
      ],
    },
    {
      title: 'ToDoList-App-Swift',
      description: 'A simple and intuitive to-do list app using SwiftUI with clean UI and reactive state management.',
      detailedDescription: 'Created a simple and intuitive to-do list app using SwiftUI. The app allows users to add, edit, delete, and mark tasks as complete. Focused on clean UI, reactive state management, and SwiftUI best practices. This project showcases understanding of SwiftUI fundamentals, state management, and creating user-friendly interfaces.',
      tech: ['SwiftUI', 'Swift', 'State Management'],
      gradient: 'from-indigo-500 to-blue-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/ToDoList-App',
      imageUrls: ['/images/ToDoList.jpeg'],
    },
    {
      title: 'Weather-App-Swift',
      description: 'A weather forecast application with location-based services and beautiful UI.',
      detailedDescription: 'A weather application that displays current weather conditions and forecasts. Features include location-based weather data, beautiful UI design, weather icons, temperature display, and forecast information. Built with SwiftUI and integrates with weather APIs. Demonstrates proficiency in API integration, location services, and creating visually appealing interfaces.',
      tech: ['SwiftUI', 'Swift', 'Core Location', 'Weather API'],
      gradient: 'from-cyan-500 to-blue-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/Weather-App-Swift',
      imageUrls: ['/images/weather-app.png'],
    },
    {
      title: 'WorkForThat',
      description: 'A money saving app and expense tracker with a calendar-like structure to help users track and manage their finances.',
      detailedDescription: 'WorkForThat is a money saving app and expense tracker built with Swift and SwiftUI. The app features a calendar-like structure that helps users track expenses, manage savings goals, and visualize their financial progress over time. Users can log daily expenses, set savings targets, and view their spending patterns through an intuitive calendar interface. Built with Supabase for backend services, demonstrating proficiency in data visualization, calendar UI design, financial tracking features, and cloud database integration.',
      tech: ['Swift', 'SwiftUI', 'Supabase', 'Calendar UI', 'Data Management'],
      gradient: 'from-cyan-500 to-teal-500',
      isWork: false,
      githubUrl: 'https://github.com/FDC-Kyle/WorkForThat',
      imageUrls: [
        '/images/WorkForThat-1.png',
        '/images/WorkForThat-2.jpeg',
        '/images/WorkForThat-3.jpeg',
        '/images/WorkForThat-4.jpeg',
        '/images/WorkForThat-5.jpeg',
      ],
    },
    {
      title: 'CateringFinds',
      description: 'A dynamic web-based multi-vendor eCommerce platform for catering services in Iligan City.',
      detailedDescription: 'Engineered a dynamic web-based multi-vendor eCommerce platform enabling streamlined exploration and ordering from a diverse range of catering services. Facilitated customers\' decision-making process by providing comprehensive information and options for their event requirements. Built with PHP, MySQL, HTML, CSS, and JavaScript, demonstrating full-stack development capabilities.',
      tech: ['PHP', 'MySQL', 'HTML/CSS/JS', 'Web Development'],
      gradient: 'from-emerald-500 to-green-500',
      isWork: false,
      githubUrl: 'https://github.com/kylevillz/ThesisCateringFinds',
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A collection of iOS applications showcasing my development skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect rounded-2xl p-6 card-hover group cursor-pointer"
              onClick={() => {
                setSelectedProject(index)
                setCurrentImageIndex(prev => ({ ...prev, [index]: 0 }))
              }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-4 text-3xl`}>
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-colors">
                {project.title}
              </h3>
              
              <p className="text-white/70 mb-4 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4 items-center flex-wrap">
                {project.isWork && (
                  <span className="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                    Professional Work
                  </span>
                )}
                {project.appStoreUrl && (
                  <motion.a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    App Store
                  </motion.a>
                )}
                {project.githubUrl && (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </motion.a>
                )}
                <span className="text-xs text-white/60">Click for details →</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                onClick={() => setSelectedProject(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={() => setSelectedProject(null)}
              >
                <motion.div
                  className="glass-effect rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-gradient mb-2">
                        {projects[selectedProject].title}
                      </h3>
                      {projects[selectedProject].isWork && (
                        <span className="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                          Professional Work
                        </span>
                      )}
                    </div>
                    <motion.button
                      onClick={() => setSelectedProject(null)}
                      className="text-white/60 hover:text-white transition-colors"
                      whileHover={{ rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.button>
                  </div>

                  {projects[selectedProject].imageUrls && projects[selectedProject].imageUrls.length > 0 && (
                    <div className="mb-6">
                      <div className="relative w-full h-96 rounded-xl overflow-hidden bg-white/5">
                        {/* Image Carousel */}
                        <div className="relative w-full h-full">
                          {projects[selectedProject].imageUrls.map((imgUrl, imgIndex) => {
                            const currentIndex = currentImageIndex[selectedProject] || 0
                            return (
                              <motion.div
                                key={imgIndex}
                                initial={{ opacity: 0, x: imgIndex > currentIndex ? 100 : -100 }}
                                animate={{ 
                                  opacity: imgIndex === currentIndex ? 1 : 0,
                                  x: imgIndex === currentIndex ? 0 : imgIndex > currentIndex ? 100 : -100,
                                  scale: imgIndex === currentIndex ? 1 : 0.95
                                }}
                                transition={{ duration: 0.3 }}
                                className={`absolute inset-0 ${imgIndex === currentIndex ? 'z-10' : 'z-0'}`}
                              >
                                <Image
                                  src={imgUrl}
                                  alt={`${projects[selectedProject].title} - Image ${imgIndex + 1}`}
                                  fill
                                  className="object-contain rounded-xl"
                                  unoptimized
                                />
                              </motion.div>
                            )
                          })}
                          
                          {/* Navigation Arrows */}
                          {projects[selectedProject].imageUrls && projects[selectedProject].imageUrls.length > 1 && (
                            <>
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const currentIndex = currentImageIndex[selectedProject] || 0
                                  const imageUrls = projects[selectedProject].imageUrls
                                  const newIndex = currentIndex > 0 
                                    ? currentIndex - 1 
                                    : (imageUrls?.length || 1) - 1
                                  setCurrentImageIndex(prev => ({ ...prev, [selectedProject]: newIndex }))
                                }}
                                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <ChevronLeft className="w-6 h-6 text-white" />
                              </motion.button>
                              
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const currentIndex = currentImageIndex[selectedProject] || 0
                                  const imageUrls = projects[selectedProject].imageUrls
                                  const newIndex = currentIndex < (imageUrls?.length || 1) - 1
                                    ? currentIndex + 1
                                    : 0
                                  setCurrentImageIndex(prev => ({ ...prev, [selectedProject]: newIndex }))
                                }}
                                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <ChevronRight className="w-6 h-6 text-white" />
                              </motion.button>
                            </>
                          )}
                        </div>
                        
                        {/* Dots Indicator */}
                        {projects[selectedProject].imageUrls.length > 1 && (
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                            {projects[selectedProject].imageUrls.map((_, imgIndex) => {
                              const currentIndex = currentImageIndex[selectedProject] || 0
                              return (
                                <button
                                  key={imgIndex}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setCurrentImageIndex(prev => ({ ...prev, [selectedProject]: imgIndex }))
                                  }}
                                  className={`w-2 h-2 rounded-full transition-all ${
                                    imgIndex === currentIndex 
                                      ? 'bg-white w-6' 
                                      : 'bg-white/50 hover:bg-white/70'
                                  }`}
                                />
                              )
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3 text-white">Description</h4>
                    <p className="text-white/80 leading-relaxed mb-4">
                      {projects[selectedProject].detailedDescription}
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3 text-white">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[selectedProject].tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-white/10 rounded-full text-sm text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 flex-wrap">
                    {projects[selectedProject].appStoreUrl && (
                      <motion.a
                        href={projects[selectedProject].appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-5 h-5" />
                        View on App Store
                      </motion.a>
                    )}
                    {projects[selectedProject].githubUrl && (
                      <motion.a
                        href={projects[selectedProject].githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-5 h-5" />
                        View on GitHub
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
