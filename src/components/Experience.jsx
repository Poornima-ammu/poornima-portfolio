import ScrollReveal from './ScrollReveal'

function Experience() {
  return (
        <ScrollReveal>

    <section id="experience" className="experience-section">

      <div className="section-heading">
        <p>My professional journey</p>
        <h2>Experience</h2>
      </div>

      <div className="experience-card">

        <div className="experience-header">
          <div>
            <h3>Full Stack Java Developer Intern</h3>
            <h4>Besant Technologies</h4>
          </div>

          <span className="experience-date">
            Feb 2026 – Jul 2026
          </span>
        </div>

        <p className="experience-location">
          Bengaluru, India
        </p>

        <ul className="experience-points">
          <li>
            Designed and delivered scalable backend modules using
            Core Java, Collections, Multithreading, and Hibernate/JPA.
          </li>

          <li>
            Built RESTful endpoints using GET, POST, PUT, and DELETE
            operations with JSON processing and Servlet/JSP modules.
          </li>

          <li>
            Validated REST endpoints using Postman and participated
            in code reviews and root-cause debugging.
          </li>

          <li>
            Tracked fixes and technical tasks using JIRA while
            working across the Agile software development lifecycle.
          </li>
        </ul>

        <div className="experience-tech">
          <span>Java</span>
          <span>Hibernate/JPA</span>
          <span>REST APIs</span>
          <span>Servlets</span>
          <span>JSP</span>
          <span>Postman</span>
          <span>JIRA</span>
        </div>

      </div>

    </section>
        </ScrollReveal>

  )
}

export default Experience