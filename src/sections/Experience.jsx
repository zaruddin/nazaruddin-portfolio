
const experiences = [
  {
    id: 'internship',
    type: 'Professional Experience',
    role: 'Web Developer Intern',
    company: 'PT Mitra Cerdas Nusantara',
    period: 'September 2024 – January 2025',
    location: 'Indonesia',
    description:
      'Contributed to web development projects by building responsive landing pages, implementing user interfaces, and supporting the development of web-based applications.',
    responsibilities: [
      'Developed and implemented responsive landing page interfaces.',
      'Built frontend interfaces using React.js and Next.js.',
      'Utilized Tailwind CSS to create consistent and responsive layouts.',
      'Implemented interface animations using Framer Motion.',
      'Contributed to the development of web-based application projects.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'JavaScript',
    ],
  },
  {
    id: 'data-entry',
    type: 'Work Experience',
    role: 'Data Entry Staff',
    company: 'Data Management & Administration',
    period: 'Approximately 2 Years',
    location: 'Indonesia',
    description:
      'Handled administrative data operations with a focus on data accuracy, organization, and information management.',
    responsibilities: [
      'Performed data entry and maintained digital records.',
      'Reviewed and verified information for accuracy.',
      'Organized and updated administrative data.',
      'Supported data documentation and reporting activities.',
    ],
    technologies: [
      'Microsoft Excel',
      'Microsoft Word',
      'Data Management',
      'Digital Documentation',
    ],
  },
  {
    id: 'rfid-project',
    type: 'Project-Based Experience',
    role: 'Full-Stack Web Developer',
    company: 'RFID Attendance Information System',
    period: 'Final Year Project',
    location: 'Academic Project',
    description:
      'Designed and developed a web-based student attendance system integrating RFID technology with real-time attendance monitoring.',
    responsibilities: [
      'Developed frontend interfaces and attendance monitoring dashboards.',
      'Built backend services using Node.js and Express.js.',
      'Integrated MongoDB for attendance and user data management.',
      'Implemented real-time communication using WebSocket.',
      'Integrated RFID attendance recording and WhatsApp notifications through Fonnte API.',
    ],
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
  },
  {
    id: 'andalucia-project',
    type: 'Personal Project',
    role: 'Full-Stack Developer',
    company: 'Al-Andalucia Management System',
    period: 'In Development',
    location: 'Personal Project',
    description:
      'Developing a web-based management application designed to support administrative and educational activities in a pesantren environment.',
    responsibilities: [
      'Designed the application structure and system architecture.',
      'Developed the frontend using React.js and Tailwind CSS.',
      'Built backend services using Node.js and Express.js.',
      'Implemented authentication and administrative dashboard features.',
      'Designed MongoDB data models for application requirements.',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0b1220] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Career Journey
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Work <span className="text-emerald-400">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            My professional experience, technical contributions, and
            project-based journey in software development.
          </p>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-emerald-400" />
        </div>

        {/* Experience Timeline */}
        <div className="mx-auto max-w-4xl">
          <div className="relative space-y-10 border-l border-slate-800 pl-6 md:pl-10">

            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="group relative rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 md:p-10"
              >

                {/* Timeline Marker */}
                <div className="absolute -left-[34px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[#0b1220] bg-emerald-400 md:-left-[48px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>

                {/* Experience Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <span className="w-fit rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    {experience.type}
                  </span>

                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="text-emerald-400">▸</span>
                    {experience.period}
                  </div>
                </div>

                {/* Role */}
                <h3 className="text-2xl font-bold leading-snug text-white md:text-3xl">
                  {experience.role}
                </h3>

                {/* Company */}
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-emerald-400">
                    {experience.company}
                  </span>

                  <span className="text-slate-600">•</span>

                  <span className="text-sm text-slate-500">
                    {experience.location}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-6 text-sm leading-8 text-slate-400 md:text-base">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-8">
                  <h4 className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-white">
                    <span className="h-5 w-1 rounded-full bg-emerald-400" />
                    Key Responsibilities
                  </h4>

                  <ul className="space-y-4">
                    {experience.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-400"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-9 border-t border-slate-800 pt-7">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                    Technologies & Tools
                  </h4>

                  <div className="flex flex-wrap gap-2.5">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 md:text-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience