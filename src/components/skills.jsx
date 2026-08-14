import ScrollReveal from './ScrollReveal'
import '../styles/skills.css'

function Skills() {

  const skillGroups = [
    {
      title: 'Backend Development',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Spring Boot', level: 85 },
        { name: 'Spring MVC', level: 82 },
        { name: 'REST APIs', level: 88 },
        { name: 'Hibernate / JPA', level: 82 },
        { name: 'Microservices', level: 78 },
      ],
    },

    {
      title: 'Database & Caching',
      skills: [
        { name: 'MySQL', level: 88 },
        { name: 'SQL', level: 88 },
        { name: 'MongoDB', level: 75 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'Redis', level: 68 },
        { name: 'JDBC', level: 82 },
      ],
    },

    {
      title: 'Messaging & Cloud',
      skills: [
        { name: 'Apache Kafka', level: 72 },
        { name: 'AWS EC2', level: 68 },
        { name: 'AWS S3', level: 68 },
      ],
    },

    {
      title: 'Testing & Tools',
      skills: [
        { name: 'JUnit', level: 78 },
        { name: 'Mockito', level: 72 },
        { name: 'Postman', level: 88 },
        { name: 'Swagger', level: 82 },
        { name: 'Maven', level: 85 },
        { name: 'Git / GitHub', level: 85 },
        { name: 'Docker', level: 65 },
        { name: 'Jenkins', level: 60 },
        { name: 'JIRA', level: 75 },
      ],
    },
  ]


  /*
   * Main skills shown in the visual graph
   */

  const proficiencySkills = [
    { name: 'Java', level: 90 },
    { name: 'REST APIs', level: 88 },
    { name: 'Spring Boot', level: 85 },
    { name: 'MySQL', level: 88 },
    { name: 'Hibernate / JPA', level: 82 },
    { name: 'Spring MVC', level: 82 },
    { name: 'Microservices', level: 78 },
    { name: 'Apache Kafka', level: 72 },
  ]


  return (
    <ScrollReveal>

      <section
        id="skills"
        className="skills-section"
      >

        {/* =========================================
            SECTION HEADING
        ========================================= */}

        <div className="section-heading skills-animate skills-delay-1">

          <p>
            My technical expertise
          </p>

          <h2>
            Skills
          </h2>

        </div>


        {/* =========================================
            PROFICIENCY GRAPH
        ========================================= */}

        <div className="proficiency-card skills-animate skills-delay-2">

          <div className="proficiency-header">

            <div>
              <span className="proficiency-label">
                Technical Proficiency
              </span>

              <h3>
                Backend & Development Skills
              </h3>
            </div>

            <span className="proficiency-badge">
              Java Focused
            </span>

          </div>


          <div className="proficiency-chart">

            {proficiencySkills.map((skill, index) => (

              <div
                className="proficiency-row"
                key={skill.name}
                style={{
                  '--skill-delay': `${index * 0.08}s`,
                }}
              >

                <div className="proficiency-info">

                  <span>
                    {skill.name}
                  </span>

                  <strong>
                    {skill.level}%
                  </strong>

                </div>


                <div className="proficiency-track">

                  <div
                    className="proficiency-progress"
                    style={{
                      '--skill-level': `${skill.level}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* =========================================
            SKILL GROUPS
        ========================================= */}

        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <div
              className={`skill-card skills-animate skill-card-delay-${index + 3}`}
              key={group.title}
            >

              <div className="skill-card-header">

                <span className="skill-card-number">
                  0{index + 1}
                </span>

                <h3>
                  {group.title}
                </h3>

              </div>


              <div className="skill-list">

                {group.skills.map((skill) => (

                  <div
                    className="skill-item"
                    key={skill.name}
                  >

                    <div className="skill-info">

                      <span>
                        {skill.name}
                      </span>

                      <span>
                        {skill.level}%
                      </span>

                    </div>


                    <div className="skill-bar">

                      <div
                        className="skill-progress"
                        style={{
                          '--skill-level': `${skill.level}%`,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Skills