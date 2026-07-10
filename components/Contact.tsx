'use client'

import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'

export default function Contact() {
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
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 to-white p-8 sm:p-12 shadow-[0_20px_60px_-20px_rgba(37,99,235,0.2)]"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 gradient-text leading-tight break-words"
          >
            Let's Work Together
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto"
          >
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </motion.p>

          <motion.div
            variants={containerVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
          >
            <motion.a
              variants={itemVariants}
              href="mailto:kionicersa@gmail.com"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all duration-300 font-semibold"
            >
              <FiMail size={20} />
              Email Me
            </motion.a>

            <motion.a
              variants={itemVariants}
              href="https://github.com/kionicersa-code"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 border border-blue-200 text-blue-600 rounded-full hover:bg-blue-50 transition-all duration-300 font-semibold"
            >
              <FiGithub size={20} />
              GitHub
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="space-y-4 text-gray-600"
          >
            <p>
              <span className="font-semibold">Email:</span> kionicersa@gmail.com
            </p>
            <p>
              <span className="font-semibold">GitHub:</span>{' '}
              <a
                href="https://github.com/kionicersa-code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                kionicersa-code
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
