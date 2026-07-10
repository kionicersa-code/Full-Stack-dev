'use client'

import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

export default function Projects() {
  const projects = [
    {
      title: 'Nexus Commerce',
      description: 'A modern e-commerce platform with secure payments, product management, and a fast checkout experience for growing brands.',
      tags: ['React', 'Node.js', 'MongoDB'],
      link: '#',
      github: 'https://github.com/kionicersa-code',
    },
    {
      title: 'InsightFlow Analytics',
      description: 'A data-driven dashboard for visualizing business metrics, automating reporting, and uncovering actionable insights.',
      tags: ['Next.js', 'TypeScript', 'Tailwind'],
      link: '#',
      github: 'https://github.com/kionicersa-code',
    },
    {
      title: 'HealthSync Mobile',
      description: 'A cross-platform mobile app focused on wellness tracking, appointment reminders, and a smooth user experience.',
      tags: ['Flutter', 'Firebase', 'Dart'],
      link: '#',
      github: 'https://github.com/kionicersa-code',
    },
    {
      title: 'DevHub CMS',
      description: 'A content management system designed for teams to publish and organize digital content with speed and clarity.',
      tags: ['Vue', 'Nest.js', 'PostgreSQL'],
      link: '#',
      github: 'https://github.com/kionicersa-code',
    },
  ]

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
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50/80">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold mb-10 gradient-text"
        >
          Featured Projects
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-4"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group bg-white rounded-[28px] overflow-hidden border border-gray-200 shadow-sm hover:shadow-[0_25px_70px_-25px_rgba(15,23,42,0.35)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.7),_transparent_45%)]" />
                <div className="relative w-[85%] h-[70%] rounded-2xl border border-white/70 bg-white/70 shadow-inner backdrop-blur-sm p-3">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 h-[calc(100%-1.5rem)]">
                    <div className="col-span-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500" />
                    <div className="space-y-2">
                      <div className="h-6 rounded-lg bg-white/80" />
                      <div className="h-6 rounded-lg bg-white/70" />
                      <div className="h-12 rounded-lg bg-white/60" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
                  >
                    <FiExternalLink size={16} /> View
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
                  >
                    <FiGithub size={16} /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
