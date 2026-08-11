import ScrollReveal from './ScrollReveal'

function About() {
  return (


      <section id="about" className="about-section">

        <div className="section-heading">

          <p className="reveal-item reveal-1">
            Get to know me
          </p>

          <h2 className="reveal-item reveal-2">
            About Me
          </h2>

        </div>


        <div className="about-content">

          <div className="about-text">

            <p className="reveal-item reveal-3">
              I'm Poornima C, a Java Backend Developer and Computer Science
              graduate specializing in Spring Boot, REST APIs, Hibernate/JPA,
              and microservices-based backend architectures.
            </p>

            <p className="reveal-item reveal-4">
              I enjoy building scalable backend services, designing clean APIs,
              working with databases, and optimizing queries. I have hands-on
              experience with technologies including MySQL, MongoDB, Redis,
              Apache Kafka, and AWS.
            </p>

            <p className="reveal-item reveal-5">
              I have worked across multiple backend projects involving
              microservices, event-driven communication, database persistence,
              testing, and API documentation.
            </p>

          </div>


          <div className="about-stats">

            <div className="stat-card reveal-item reveal-6">
              <h3>8.76</h3>
              <p>CGPA</p>
            </div>

            <div className="stat-card reveal-item reveal-7">
              <h3>2026</h3>
              <p>Graduate</p>
            </div>

            <div className="stat-card reveal-item reveal-8">
              <h3>4+</h3>
              <p>Projects</p>
            </div>

            <div className="stat-card reveal-item reveal-9">
              <h3>Java</h3>
              <p>Backend Focus</p>
            </div>

          </div>

        </div>

      </section>

  )
}

export default About