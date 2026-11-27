
const skillCategories = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'Building responsive, accessible, and interactive user interfaces.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
    ],
  },
  {
    number: '02',
    title: 'Backend Development',
    description:
      'Developing server-side applications, APIs, and authentication systems.',
    skills: [
      'Node.js',
      'Express.js',
      'REST API',
      'JWT Authentication',
    ],
  },
  {
    number: '03',
    title: 'Database & Tools',
    description:
      'Managing application data and supporting development workflows.',
    skills: [
      'MongoDB',
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
    ],
  },
  {
    number: '04',
    title: 'Design & Development',
    description:
      'Translating design concepts into modern digital experiences.',
    skills: [
      'Responsive Design',
      'Framer Motion',
      'UI Implementation',
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080d16] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            What I Work With
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Technical <span className="text-emerald-400">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            A collection of technologies, tools, and development
            practices I use to build functional and meaningful
            digital solutions.
          </p>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-emerald-400" />
        </div>

        {/* Skill Categories */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <article
              key={category.number}
              className="group rounded-2xl border border-slate-800 bg-[#111827] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5 md:p-8"
            >
              {/* Card Header */}
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold tracking-widest text-emerald-400">
                  {category.number}
                </span>

                <span className="h-2 w-2 rounded-full bg-emerald-400 opacity-50 transition-opacity group-hover:opacity-100" />
              </div>

              {/* Category Title */}
              <h3 className="text-xl font-bold text-white md:text-2xl">
                {category.title}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-7 text-slate-400">
                {category.description}
              </p>

              {/* Skill Badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700/80 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
