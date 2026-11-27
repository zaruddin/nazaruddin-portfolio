
import { ArrowUpRight, Send } from 'lucide-react'
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa'
function Contact() {
  const contactLinks = [
  {
    name: 'Email',
    value: 'nazarudinnop@gmail.com',
    href: 'mailto:nazarudinnop@gmail.com',
    icon: FaEnvelope,
    color: 'text-red-400',
    background: 'bg-red-500/10',
  },
  {
    name: 'GitHub',
    value: 'github.com/zaruddin',
    href: 'https://github.com/zaruddin',
    icon: FaGithub,
    color: 'text-white',
    background: 'bg-white/10',
  },
  {
    name: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://linkedin.com/in/nazaruddin-taslim-863a532a2',
    icon: FaLinkedin,
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
  },
  {
    name: 'WhatsApp',
    value: '+62 857-1118-2115',
    href: 'https://wa.me/6285711182115',
    icon: FaWhatsapp,
    color: 'text-green-400',
    background: 'bg-green-500/10',
  },
]

  return (
    <section
      id="contact"
      className="relative overflow-hidden scroll-mt-24 px-6 py-28 sm:px-10 lg:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Get In Touch
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Build
            <span className="text-emerald-400"> Something.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Have a project, an idea, or an opportunity to collaborate?
            I'm always open to discussing new projects and building
            practical digital solutions.
          </p>
        </div>

        {/* Contact Card */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 sm:p-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">

            {/* Contact Description */}
            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Send size={26} />
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Let's work together
              </h3>

              <p className="mt-4 max-w-md leading-7 text-gray-400">
                Whether you need a website, a web application, or
                simply want to exchange ideas about technology,
                feel free to reach out.
              </p>

              <a
                href="https://wa.me/6285711182115"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400"
              >
                Chat on WhatsApp
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Contact Links */}
            <div className="space-y-4">
              {contactLinks.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/[0.05]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.background} ${item.color}`}>
                        <Icon size={25} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm text-gray-500">
                          {item.name}
                        </p>

                        <p className="mt-1 break-all font-medium text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="ml-3 shrink-0 text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-400"
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Closing Text */}
        <p className="mt-12 text-center text-sm text-gray-500">
          Thanks for visiting my portfolio. Let's create something meaningful.
        </p>
      </div>
    </section>
  )
}

export default Contact
