
import { ArrowUp } from 'lucide-react'
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa'

function Footer() {
  const currentYear = new Date().getFullYear()

  const navigationLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/zaruddin',
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/nazaruddin-taslim-863a532a2',
      icon: FaLinkedin,
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/6285711182115',
      icon: FaWhatsapp,
    },
    {
      name: 'Email',
      href: 'mailto:nazarudinnop@gmail.com',
      icon: FaEnvelope,
    },
  ]

  return (
    <footer className="border-t border-slate-800 bg-[#080d16] px-6 py-12 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Nazaruddin
              <span className="text-emerald-400">.</span>
            </a>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Software Developer focused on building meaningful digital
              solutions through web applications and technology.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Quick Links
            </h3>

            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Connect With Me
            </h3>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-400 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-400"
                  >
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {currentYear} Nazaruddin Taslim Nobisa. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors duration-300 hover:text-emerald-400"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
