import { useState } from 'react'
import ScrollReveal from './ScrollReveal'


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigation = (id) => {
    setMenuOpen(false)

    const section = document.getElementById(id)

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
  }

  return (
        <ScrollReveal>

    <nav className="navbar">

      {/* Logo */}
      <a
        href="#home"
        className="nav-logo"
        onClick={(e) => {
          e.preventDefault()
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })
          setMenuOpen(false)
        }}
      >
        Poornima<span>.</span>
      </a>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            })
            setMenuOpen(false)
          }}
        >
          Home
        </a>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('about')
          }}
        >
          About
        </a>

        <a
          href="#skills"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('skills')
          }}
        >
          Skills
        </a>

        <a
          href="#experience"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('experience')
          }}
        >
          Experience
        </a>

        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('projects')
          }}
        >
          Projects
        </a>

        <a
          href="#education"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('education')
          }}
        >
          Education
        </a>

        <a
          href="#certifications"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('certifications')
          }}
        >
          Certifications
        </a>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            handleNavigation('contact')
          }}
        >
          Contact
        </a>

      </div>

      {/* Mobile Menu */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

    </nav>
        </ScrollReveal>

  )
}

export default Navbar