import ScrollReveal from './ScrollReveal'
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa'

import '../styles/contact.css'

function Contact() {

  const phoneNumber = '918904313439'
  const email = 'poornima.c.dev@gmail.com'

  const whatsappMessage =
    'Hi Poornima, I found your portfolio and would like to connect with you regarding an opportunity.'

  const emailSubject =
    'Opportunity / Collaboration'

  const emailMessage =
    'Hi Poornima,\n\nI found your portfolio and would like to connect with you regarding an opportunity.\n\nRegards,'

  return (
    <ScrollReveal>

      <section
        id="contact"
        className="contact-section"
      >

        <div className="section-heading">

          <p>
            Let's connect
          </p>

          <h2>
            Get In Touch
          </h2>

        </div>

        <div className="contact-intro">

          <h3>
            Let's build something together.
          </h3>

          <p>
            I'm currently looking for opportunities as a
            Java Backend Developer. Feel free to reach out
            through any of the options below.
          </p>

        </div>

        <div className="contact-options">

          {/* WhatsApp */}

          <a
            className="contact-option"
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
              whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >

            <div className="contact-icon">
              <FaWhatsapp />
            </div>

            <div>
              <h3>
                WhatsApp
              </h3>

              <p>
                Send me a WhatsApp message
              </p>
            </div>

            <span className="contact-arrow">
              →
            </span>

          </a>


          {/* Email */}

          <a
            className="contact-option"
            href={`mailto:${email}?subject=${encodeURIComponent(
              emailSubject
            )}&body=${encodeURIComponent(
              emailMessage
            )}`}
          >

            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <h3>
                Email
              </h3>

              <p>
                Send me an email
              </p>
            </div>

            <span className="contact-arrow">
              →
            </span>

          </a>


          {/* Phone */}

          <a
            className="contact-option"
            href={`tel:+${phoneNumber}`}
          >

            <div className="contact-icon">
              <FaPhoneAlt />
            </div>

            <div>
              <h3>
                Call Me
              </h3>

              <p>
                Give me a call
              </p>
            </div>

            <span className="contact-arrow">
              →
            </span>

          </a>

        </div>


        <div className="social-links">

          <a
            href="https://www.linkedin.com/in/poornima-c-753871249"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Poornima-ammu"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

        </div>

      </section>

    </ScrollReveal>
  )
}

export default Contact