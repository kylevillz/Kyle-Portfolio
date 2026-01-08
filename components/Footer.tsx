'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Kyle Villanueva. Built with Next.js and deployed on Vercel.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
