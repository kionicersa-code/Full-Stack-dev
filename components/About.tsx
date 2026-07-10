'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/80">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold mb-12 gradient-text"
        >
          About Me
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)]">
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                {/* Placeholder for profile image */}
                <span className="text-lg">Profile Image</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Kioni Cerss
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4 text-lg">
                I'm a passionate Full-Stack Developer and Software Engineer with expertise in building scalable applications and creating reliable digital experiences.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                With a strong foundation in modern web technologies and software engineering practices, I create solutions that combine elegant design with robust functionality. I'm committed to continuous learning and staying updated with the latest industry trends.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-4"
            >
              <h4 className="text-lg font-semibold text-gray-900">
                Professional Values
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Problem Solving</p>
                    <p className="text-gray-600 text-sm">Approaching challenges with systematic thinking and creative solutions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Quality Code</p>
                    <p className="text-gray-600 text-sm">Writing clean, maintainable, and efficient code</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Continuous Learning</p>
                    <p className="text-gray-600 text-sm">Always exploring new technologies and best practices</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
