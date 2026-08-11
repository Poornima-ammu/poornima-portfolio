import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <About />

        <Skills />

        <Experience />

        <Projects />

        <Education />

        <Certifications />

        <Contact />

      </main>
    </>
  )
}

export default App