'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skills = [
    { category: 'Frontend', items: ['React', 'Vue', 'Angular', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Nest.js', 'Express', 'Python', 'RESTful APIs', 'GraphQL'] },
    { category: 'Data Engineering', items: ['SQL', 'Data Analysis', 'ETL', 'Data Visualization', 'Python', 'Data Pipelines'] },
    { category: 'Mobile', items: ['Flutter', 'React Native', 'Mobile UI/UX', 'Cross-platform Development'] },
    { category: 'Tools & Platforms', items: ['Git', 'Docker', 'AWS', 'Firebase', 'MongoDB', 'PostgreSQL'] },
    { category: 'Other', items: ['Framer Motion', 'Figma', 'UI/UX Design', 'Agile', 'Testing', 'CI/CD'] },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold mb-12 gradient-text"
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((skillGroup) => (
            <motion.div
              key={skillGroup.category}
              variants={itemVariants}
              className="p-6 rounded-lg border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
