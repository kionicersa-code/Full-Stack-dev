'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skills = [
    {
      category: 'Frontend Development',
      title: 'UI Engineering',
      description: 'Building polished, responsive interfaces with modern front-end frameworks and design systems.',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue', 'Angular'],
      featured: true,
    },
    {
      category: 'Backend Development',
      title: 'API & Server Architecture',
      description: 'Creating scalable services, robust APIs, and reliable application logic for product growth.',
      items: ['Node.js', 'Express', 'Nest.js', 'Python', 'REST APIs', 'GraphQL'],
      featured: true,
    },
    {
      category: 'Software Engineering',
      title: 'Architecture & Delivery',
      description: 'Applying clean architecture, testing, debugging, and performance optimization to ship dependable products.',
      items: ['System Design', 'Clean Code', 'Testing', 'CI/CD', 'Debugging', 'Performance'],
      featured: true,
    },
    {
      category: 'Mobile Development',
      title: 'Cross-Platform Apps',
      description: 'Designing mobile experiences that feel native and work smoothly across devices.',
      items: ['Flutter', 'React Native', 'Mobile UI', 'App Deployment'],
      featured: false,
    },
    {
      category: 'DevOps & Tools',
      title: 'Workflow & Deployment',
      description: 'Using modern tools and cloud platforms to streamline development, collaboration, and releases.',
      items: ['Git', 'Docker', 'AWS', 'Firebase', 'MongoDB', 'PostgreSQL'],
      featured: false,
    },
    {
      category: 'Design & Product',
      title: 'User-Centered Thinking',
      description: 'Bridging design, product, and engineering to craft intuitive digital experiences.',
      items: ['UX Strategy', 'Figma', 'Prototyping', 'Agile', 'UI/UX', 'Product Thinking'],
      featured: false,
    },
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold mb-4 gradient-text"
        >
          Skills & Expertise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 mb-10 max-w-3xl"
        >
          A blend of product thinking, engineering depth, and modern tooling to build dependable digital experiences.
        </motion.p>

        <div className="grid gap-6 lg:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.article
              key={skill.category}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: '0 20px 45px -18px rgba(37, 99, 235, 0.3)' }}
              className={`relative overflow-visible rounded-[32px] border p-7 sm:p-8 shadow-sm ${skill.featured ? 'border-blue-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 shadow-blue-100/60' : 'border-gray-200 bg-gradient-to-br from-white to-blue-50/40'}`}
            >
              <div className={`absolute inset-0 ${skill.featured ? 'bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_60%)]' : 'bg-[radial-gradient(circle_at_top_right,_rgba(147,197,253,0.12),_transparent_50%)]'}`} />
              <div className="relative z-10">
                <div className="mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 break-words">{skill.category}</p>
                    {skill.featured && (
                      <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-sm">
                        Core
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-3 leading-tight break-words">{skill.title}</h3>
                </div>
                <p className="text-gray-600 text-base leading-relaxed mb-6 break-words">{skill.description}</p>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-white/80 text-blue-600 rounded-full text-sm font-medium border border-blue-100 backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
