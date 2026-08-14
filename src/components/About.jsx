import ScrollReveal from './ScrollReveal'
import '../styles/about.css'

function About() {
  return (
    <ScrollReveal>

      <section id="about" className="about-section">

        <div className="section-heading about-animate about-delay-1">
          <p>Get to know me</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">

          <div className="about-text">

            <p className="about-animate about-delay-2">
              I'm Poornima C, a Java Backend Developer and Computer Science
              graduate specializing in Spring Boot, REST APIs, Hibernate/JPA,
              and microservices-based backend architectures.
            </p>

            <p className="about-animate about-delay-3">
              I enjoy building scalable backend services, designing clean APIs,
              working with databases, and optimizing queries. I have hands-on
              experience with technologies including MySQL, MongoDB, Redis,
              Apache Kafka, and AWS.
            </p>

            <p className="about-animate about-delay-4">
              I have worked across multiple backend projects involving
              microservices, event-driven communication, database persistence,
              testing, and API documentation.
            </p>

          </div>

          <div className="about-stats">

            <div className="stat-card about-animate about-delay-2">
              <span className="stat-number">8.76</span>
              <span className="stat-label">CGPA</span>
            </div>

            <div className="stat-card about-animate about-delay-3">
              <span className="stat-number">2026</span>
              <span className="stat-label">Graduate</span>
            </div>

            <div className="stat-card about-animate about-delay-4">
              <span className="stat-number">4+</span>
              <span className="stat-label">Projects</span>
            </div>

            <div className="stat-card about-animate about-delay-5">
              <span className="stat-number">Java</span>
              <span className="stat-label">Backend Focus</span>
            </div>

          </div>

        </div>

      </section>

    </ScrollReveal>
  )
}

export default About