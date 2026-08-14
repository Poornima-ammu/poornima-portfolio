import ScrollReveal from './ScrollReveal'
import '../styles/education.css'

function Education() {

  const education = [
    {
      degree: 'B.E. Computer Science Engineering',
      institution:
        'East Point College of Engineering & Technology',
      location: 'Bengaluru',
      period: '2022 – 2026',
      score: 'CGPA: 8.76 / 10',
    },

    {
      degree: 'Pre-University (PCMB)',
      institution:
        'Mahila Samaja PU College',
      location: 'Kolar',
      period: '2020 – 2022',
      score: '91%',
    },
  ]

  return (
    <ScrollReveal>

      <section
        id="education"
        className="education-section"
      >

        <div className="section-heading education-animate education-delay-1">
          <p>My academic background</p>
          <h2>Education</h2>
        </div>

        <div className="education-list">

          {education.map((item, index) => (

            <div
              className={`education-card education-animate education-delay-${index + 2}`}
              key={item.degree}
            >

              <div className="education-number">
                0{index + 1}
              </div>

              <div className="education-main">

                <h3>
                  {item.degree}
                </h3>

                <h4>
                  {item.institution}
                </h4>

                <p>
                  📍 {item.location}
                </p>

              </div>

              <div className="education-details">

                <span>
                  {item.period}
                </span>

                <strong>
                  {item.score}
                </strong>

              </div>

            </div>

          ))}

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Education