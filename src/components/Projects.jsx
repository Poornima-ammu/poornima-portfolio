import ScrollReveal from './ScrollReveal'
import '../styles/projects.css'

const projects = [
  {
    title: 'Merchant Management System',
    category: 'Spring Boot Microservices',

    github:
      'https://github.com/Poornima-ammu/Merchant-Management-System',

    description:
      'A microservices-based merchant management application with REST APIs for merchant creation and lookup by ID, name, and phone number.',

    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'Eureka',
      'OpenFeign',
      'RestTemplate',
      'Swagger'
    ],

    highlights: [
      'Implemented Controller-Service-Repository architecture.',
      'Built CRUD persistence using Spring Data JPA and Hibernate.',
      'Integrated Eureka for service discovery.',
      'Implemented inter-service communication using OpenFeign and RestTemplate.',
      'Documented APIs using Swagger/OpenAPI.'
    ]
  },

  {
    title: 'Admin Portal',
    category: 'Spring Boot Microservices',

    github:
      'https://github.com/Poornima-ammu/Admin-Portal/tree/main',

    description:
      'A Spring Boot microservices-based Admin Portal developed to communicate with the Merchant Management System using RestTemplate and OpenFeign, with service discovery through Eureka.',

    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'MySQL',
      'RestTemplate',
      'OpenFeign',
      'Eureka',
      'REST APIs',
      'Swagger'
    ],

    highlights: [
      'Implemented Admin Management APIs.',
      'Integrated Merchant Management functionality.',
      'Implemented inter-service communication using RestTemplate.',
      'Implemented inter-service communication using OpenFeign Client.',
      'Registered services with Eureka for service discovery.',
      'Implemented layered architecture with Spring Data JPA and MySQL.',
      'Documented REST APIs using Swagger.'
    ]
  },

  {
    title: 'BugHunter',
    category: 'Spring Boot REST API Backend',

    github:
      'https://github.com/Poornima-ammu/BugHunter',

    description:
      'A Spring Boot backend application using layered architecture and Kafka-based asynchronous communication for bug-status events.',

    technologies: [
      'Java',
      'Spring Boot',
      'Hibernate/JPA',
      'MySQL',
      'Apache Kafka',
      'REST APIs',
      'Postman',
      'JIRA'
    ],

    highlights: [
      'Built REST APIs using Controller-Service-Repository architecture.',
      'Implemented CRUD persistence with Hibernate/JPA and MySQL.',
      'Used Apache Kafka for asynchronous bug-status events.',
      'Added input validation and custom exception handling.',
      'Created structured Postman test cases and API documentation.'
    ]
  },

  {
    title: 'Inventory Management System',
    category: 'Spring Boot Enterprise Application',

    github:
      'https://github.com/Poornima-ammu/Inventory-Management-System',

    description:
      'An enterprise inventory management application designed to manage products, suppliers, warehouses, purchase orders, sales operations, and inventory tracking.',

    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'REST APIs',
      'Microservices',
      'OpenFeign',
      'JUnit',
      'Mockito'
    ],

    highlights: [
      'Designed backend modules for product, supplier, warehouse, purchase, and inventory management.',
      'Implemented REST APIs using Spring Boot and layered architecture.',
      'Used Spring Data JPA and Hibernate for database persistence.',
      'Implemented service-to-service communication using OpenFeign.',
      'Added validation and unit testing using JUnit and Mockito.'
    ]
  },

  {
    title: 'CodeArena',
    category: 'Full Stack Online Coding Platform',

    github:
      'https://github.com/Poornima-ammu/Codearena',

    description:
      'A LeetCode-inspired online coding platform with secure authentication, problem management, submissions, and automated code execution.',

    technologies: [
      'Java',
      'Servlets',
      'JSP',
      'Hibernate',
      'MySQL',
      'Maven',
      'BCrypt',
      'Tomcat'
    ],

    highlights: [
      'Implemented secure BCrypt authentication and session management.',
      'Built a server-side Java code execution engine using ProcessBuilder.',
      'Implemented automated verdict evaluation for submissions.',
      'Used Servlets and JSP for dynamic web modules.',
      'Designed database persistence using Hibernate ORM and MySQL.'
    ]
  },

  {
    title: 'Bank Management System',
    category: 'Java Backend Application',

    github:
      'https://github.com/Poornima-ammu/JDBC_Projects/tree/main/bank_app',

    description:
      'A Java backend banking application implementing account management, deposits, withdrawals, balance tracking, and transaction history.',

    technologies: [
      'Core Java',
      'JDBC',
      'DAO Pattern',
      'MVC',
      'MySQL'
    ],

    highlights: [
      'Implemented account management and core banking operations.',
      'Used DAO and MVC architecture for separation of concerns.',
      'Implemented JDBC commit and rollback for fund transfers.',
      'Optimized balance and transaction-history queries using indexes.'
    ]
  }
]
function Projects() {

  return (
    <ScrollReveal>

      <section
        id="projects"
        className="projects-section"
      >

        <div className="section-heading projects-animate projects-delay-1">

          <p>
            What I've built
          </p>

          <h2>
            Projects
          </h2>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div
              className={`project-card projects-animate project-delay-${Math.min(
                index + 2,
                7
              )}`}
              key={project.title}
            >

              <span className="project-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="project-header">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

              </div>


              <div className="project-technologies">

                {project.technologies.map((technology) => (

                  <span key={technology}>
                    {technology}
                  </span>

                ))}

              </div>


              <div className="project-highlights">

                <h4>
                  Key Highlights
                </h4>

                <ul>

                  {project.highlights.map((highlight) => (

                    <li key={highlight}>
                      {highlight}
                    </li>

                  ))}

                </ul>

              </div>


              <div className="project-buttons">

                <a
                  href={project.github}
                  className="project-btn primary-project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.github}
                  className="project-btn secondary-project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Details
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Projects