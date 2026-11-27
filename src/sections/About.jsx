
function About() {
  const personalInfo = [
    {
      label: 'Education',
      title: 'Informatics Engineering',
      description: 'Universitas Esa Unggul',
    },
    {
      label: 'Experience',
      title: '5 Months Internship',
      description: 'PT Mitra Cerdas Nusantara',
    },
    {
      label: 'Development Focus',
      title: 'Full-Stack Development',
      description: 'Web & Application Development',
    },
    {
      label: 'Technical Interest',
      title: 'Backend Engineering',
      description: 'APIs, Database & System Design',
    },
  ]

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0b1220] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Get To Know Me
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            About <span className="text-emerald-400">Me</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-emerald-400" />
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* About Description */}
          <div>
            <span className="mb-5 inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-400">
              Software Developer
            </span>

            <h3 className="mb-6 text-2xl font-bold leading-snug text-white md:text-4xl">
              Turning Ideas Into
              <span className="text-emerald-400">
                {' '}Digital Solutions.
              </span>
            </h3>

            <p className="mb-5 text-base leading-8 text-slate-400">
              I am an Informatics Engineering graduate from
              Universitas Esa Unggul with a strong interest in
              software development and technology. I enjoy
              transforming ideas into functional digital products
              that solve real-world problems.
            </p>

            <p className="mb-5 text-base leading-8 text-slate-400">
              During my internship at PT Mitra Cerdas Nusantara,
              I gained practical experience developing web interfaces
              and landing pages using React, Next.js, Tailwind CSS,
              and Framer Motion.
            </p>

            <p className="text-base leading-8 text-slate-400">
              Beyond frontend development, I also explore backend
              engineering, REST APIs, database management, and
              system architecture. I am continuously learning
              and improving my ability to build reliable and
              maintainable software.
            </p>

            {/* Personal Values */}
            <div className="mt-8 flex flex-wrap gap-3">
              {['Problem Solving', 'Clean Code', 'Continuous Learning'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-700 bg-[#111827] px-4 py-2 text-sm text-slate-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Personal Information Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {personalInfo.map((info) => (
              <article
                key={info.label}
                className="group rounded-xl border border-slate-800 bg-[#111827] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50"
              >
                <p className="mb-4 text-sm font-medium text-emerald-400">
                  {info.label}
                </p>

                <h4 className="text-lg font-semibold text-white">
                  {info.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {info.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
