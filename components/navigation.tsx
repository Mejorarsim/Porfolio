"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { id: "experience", label: "Experience" },
  { id: "ai", label: "AI and ML" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "creator", label: "Creator" },
  { id: "contact", label: "Contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", ...navItems.map((item) => item.id)]
      const scrollPosition = window.scrollY + 120
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const linkClass = (id: string) =>
    `text-[15px] leading-5 font-medium transition-colors duration-150 hover:text-red ${
      activeSection === id ? "text-red" : "text-foreground"
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b-2 border-foreground">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <a href="#hero" className="text-[18px] font-bold tracking-[-0.01em] text-foreground">
            Simran Garg
          </a>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems
              .filter((item) => item.id !== "contact")
              .map((item) => (
                <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)}>
                  {item.label}
                </a>
              ))}
            <a href="#contact" className="btn btn-sm btn-yellow">
              Contact me
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border py-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className={`block py-2 ${linkClass(item.id)}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
