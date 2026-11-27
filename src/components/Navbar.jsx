
import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'
import { scrollToContact } from '../utils/scrollToContact'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800/70 bg-[#080d16]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

    
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Let's Talk Button */}
          <button
          type="button"
          onClick={scrollToContact}
          className="hidden rounded-lg border border-emerald-500/50 px-5 py-2.5 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500 hover:text-slate-950 md:block"
        >
          Let's Talk
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-300 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-slate-800 bg-[#080d16] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Let's Talk */}
            <button
              type="button"
              onClick={handleContactClick}
              className="w-full rounded-lg border border-emerald-500/50 px-5 py-2.5 text-left text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500 hover:text-slate-950"
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
