'use client'

import { motion } from 'framer-motion'

export default function Experience() {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Freelance / Independent Projects',
      period: '2023 - Present',
      description: 'Building modern web and mobile products with a strong focus on performance, user experience, and scalable architecture.',
    },
    {
      title: 'Full-Stack Developer',
      company: 'Product & Startup Teams',
      period: '2021 - 2023',
      description: 'Developed end-to-end solutions, collaborated across teams, and shipped features for real users with measurable impact.',
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agencies',
      period: '2019 - 2021',
      description: 'Created responsive interfaces and polished user experiences for client projects across multiple industries.',
    },
  ]

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold mb-12 gradient-text"
        >
          Experience
        </motion.h2>

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-300 before:via-sky-200 before:to-transparent md:before:left-1/2">
          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-blue-50/40 p-6 shadow-sm md:w-[calc(50%-1.5rem)] ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}
            >
              <div className="absolute left-[-0.95rem] top-7 hidden h-4 w-4 rounded-full border-4 border-white bg-blue-500 shadow-md md:block" />
              <div className="flex flex-col gap-2 mb-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{item.period}</span>
                </div>
                <p className="text-blue-600 font-medium">{item.company}</p>
              </div>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
