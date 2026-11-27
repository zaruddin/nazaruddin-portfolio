
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code2,
  GraduationCap,
  Landmark,
  Plane,
  BriefcaseBusiness,
  Users,
  Layers,
} from 'lucide-react'

const projects = [
  {
    id: 1,
    number: '01',
    title: 'RFID Attendance System',
    category: 'Completed',
    type: 'Final Year Project',
    description:
      'A web-based student attendance system using RFID technology to automate attendance recording, provide real-time monitoring, and deliver attendance notifications to parents.',
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'WebSocket',
      'RFID',
      'Fonnte API',
    ],
    icon: GraduationCap,
  },
  {
    id: 2,
    number: '02',
    title: 'Al-Andalucia Management System',
    category: 'In Development',
    type: 'Personal Project',
    description:
      'A web-based pesantren management application designed to digitalize student administration and educational activities through an integrated management system.',
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    icon: Landmark,
  },
  {
    id: 3,
    number: '03',
    title: 'Travel Landing Page',
    category: 'Unpublished',
    type: 'Personal Project',
    description:
      'A modern and responsive travel landing page designed to present tourism destinations and travel services through an engaging user interface.',
    technologies: ['React.js', 'Tailwind CSS'],
    icon: Plane,
  },
  {
    id: 4,
    number: '04',
    title: 'Organization Landing Page',
    category: 'Unpublished',
    type: 'Personal Project',
    description:
      'A landing page concept designed to introduce an organization, communicate its identity, and present its activities through a clean digital experience.',
    technologies: [],
    icon: Users,
  },
  {
    id: 5,
    number: '05',
    title: 'Company Landing Page',
    category: 'Internship Project',
    type: 'Professional Experience',
    description:
      'A company landing page developed during a web development internship, focusing on presenting company information through a professional and responsive interface.',
    technologies: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
    ],
    icon: BriefcaseBusiness,
  },
]

const filters = [
  'All',
  'Completed',
  'In Development',
  'Unpublished',
  'Internship Project',
]

const getStatusStyle = (category) => {
  const styles = {
    Completed:
      'border-emerald-400/20 bg-emerald-400/10 text-emerald-400',
    'In Development':
      'border-blue-400/20 bg-blue-400/10 text-blue-400',
    Unpublished:
      'border-white/10 bg-white/5 text-gray-400',
    'Internship Project':
      'border-amber-400/20 bg-amber-400/10 text-amber-400',
  }

  return styles[category] || styles.Unpublished
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        )

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0b0f0e] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-emerald-400" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              My Projects
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Featured{' '}
                <span className="text-emerald-400">
                  Projects
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                A collection of projects that reflect my experience,
                technical skills, and continuous growth in software
                development.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Layers size={18} className="text-emerald-400" />

              <span>{projects.length} Projects</span>
            </div>
          </div>
        </motion.div>

        {/* Project Filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'border-emerald-400 bg-emerald-400 text-[#0b0f0e]'
                  : 'border-white/10 bg-white/[0.03] text-gray-400 hover:border-emerald-400/50 hover:text-emerald-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = project.icon

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111715] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-950/20"
                >
                  {/* Project Preview */}
                  <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-br from-[#17241e] via-[#111715] to-[#0b0f0e]">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(52,211,153,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(52,211,153,0.12)_1px,transparent_1px)] bg-[size:30px_30px]" />
                    </div>

                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400 transition-transform duration-500 group-hover:scale-110">
                      <Icon size={36} strokeWidth={1.5} />
                    </div>

                    <span className="absolute left-5 top-5 font-mono text-xs text-gray-600">
                      PROJECT / {project.number}
                    </span>

                    <span className="absolute bottom-5 right-5 text-xs font-medium text-emerald-400/70">
                      {project.type}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(project.category)}`}
                      >
                        {project.category}
                      </span>

                      <span className="font-mono text-xs text-gray-600">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    {project.technologies.length > 0 && (
                      <div className="mt-6 border-t border-white/10 pt-5">
                        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                          <Code2 size={14} />
                          Technologies
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-1.5 text-xs text-gray-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-white/10 pt-8 text-center"
        >
          <p className="text-sm text-gray-500">
            More projects and improvements are continuously in progress.
          </p>

          <p className="mt-2 text-sm font-medium text-emerald-400">
            Building, Learning, and Growing.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
