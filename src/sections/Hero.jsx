
import { scrollToContact } from '../utils/scrollToContact'
import profileImage from '../assets/profile.png'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Hero Content */}
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm font-medium text-emerald-400">
              Welcome to My Portfolio
            </span>
          </div>

          <p className="mb-4 text-lg font-medium text-slate-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl">
            Nazaruddin
            <span className="block text-emerald-400">
              Taslim Nobisa.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-slate-200 md:text-2xl">
            Software Developer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            I build digital solutions through web development and modern
            technologies. Passionate about creating useful, efficient,
            and meaningful applications.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 font-semibold text-slate-950 transition-all hover:bg-emerald-400"
            >
              View My Work <span>↗</span>
            </a>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3.5 font-semibold text-white transition-all hover:border-emerald-400 hover:text-emerald-400"
            >
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-sm text-slate-500">
              Find me on
            </span>

            <a
              href="https://github.com/zaruddin"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-400 transition-colors hover:text-emerald-400"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/nazaruddin-taslim-863a532a2"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-400 transition-colors hover:text-emerald-400"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="relative mx-auto w-full max-w-md">

          {/* Glow Effect */}
          <div className="absolute -inset-4 rounded-[2rem] bg-emerald-500/15 blur-3xl" />

          {/* Image Container */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-[#111827] shadow-2xl shadow-emerald-950/30">

            <img
              src={profileImage}
              alt="Nazaruddin Taslim Nobisa - Software Developer"
              className="h-[420px] w-full object-cover object-center sm:h-[500px]"
              fetchPriority="high"
            />

            {/* Bottom Gradient */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d16]/90 via-[#080d16]/30 to-transparent p-6 pt-24">
              <p className="text-sm font-medium text-emerald-400">
                Software Developer
              </p>

              <h3 className="mt-1 text-xl font-bold text-white">
                Nazaruddin Taslim Nobisa
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-emerald-400 md:flex"
      >
        <span className="text-xs">Scroll to explore</span>
        <span className="text-lg">↓</span>
      </a>
    </section>
  )
}

export default Hero