import ScrollReveal from './ScrollReveal'
import '../styles/hero.css'

function Hero() {
  return (
    <ScrollReveal>

      <section id="home" className="hero">

        <div className="hero-content">

          {/* Greeting */}
          <p className="hero-greeting hero-animate hero-delay-1">
            Hi, I'm Poornima 👋
          </p>


          {/* Main Heading */}
          <h1 className="hero-animate hero-delay-2">
            Java Backend
            <span> Developer</span>
          </h1>


          {/* Description */}
          <p className="hero-description hero-animate hero-delay-3">
            I build scalable and reliable backend applications
            using Java, Spring Boot and Microservices.
          </p>


          {/* Buttons */}
          <div className="hero-buttons hero-animate hero-delay-4">

            <a
              href="#projects"
              className="primary-btn"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="secondary-btn"
            >
              Contact Me
            </a>

            <a
              href="/resume/Poornima_Java_Developer .pdf"
              className="secondary-btn resume-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>

          </div>


          {/* Technologies */}
          <div className="hero-tech hero-animate hero-delay-5">

            <span>Java</span>
            <span>Spring Boot</span>
            <span>Microservices</span>
            <span>SQL</span>
            <span>Kafka</span>

          </div>

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Hero