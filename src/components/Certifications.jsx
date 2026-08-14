import ScrollReveal from './ScrollReveal'
import '../styles/certifications.css'

function Certifications() {

  const certifications = [
    'Java Foundations – Oracle',
    'Data Structures & Algorithms using Java',
    'Database Foundations – Oracle',
    'Introduction to HTML'
  ]

  const achievements = [
    'HackerRank 4-Star Silver – Java Problem Solving',
    'HackerEarth 2-Star – Basic Programming',
    'Volunteer – Yuvaka Sangha NGO'
  ]

  return (
    <ScrollReveal>

      <section
        id="certifications"
        className="certifications-section"
      >

        <div className="section-heading certifications-animate certifications-delay-1">

          <p>
            Credentials & achievements
          </p>

          <h2>
            Certifications
          </h2>

        </div>


        <div className="certifications-grid">

          {/* Certifications */}

          <div className="credential-card certifications-animate certification-delay-2">

            <h3>
              Certifications
            </h3>

            <div className="credential-list">

              {certifications.map((certification) => (

                <div
                  className="credential-item"
                  key={certification}
                >

                  <span className="credential-dot"></span>

                  <p>
                    {certification}
                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* Achievements */}

          <div className="credential-card certifications-animate certification-delay-3">

            <h3>
              Achievements
            </h3>

            <div className="credential-list">

              {achievements.map((achievement) => (

                <div
                  className="credential-item"
                  key={achievement}
                >

                  <span className="credential-dot"></span>

                  <p>
                    {achievement}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Certifications