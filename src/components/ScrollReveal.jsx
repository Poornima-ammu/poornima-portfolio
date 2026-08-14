
import { useEffect, useRef, useState } from 'react'

function ScrollReveal({ children }) {

  const ref = useRef(null)

  const [visible, setVisible] = useState(false)

  useEffect(() => {

    const element = ref.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {

          setVisible(true)

          observer.unobserve(element)

        }

      },
      {
        threshold: 0.15
      }
    )

    observer.observe(element)

    return () => observer.disconnect()

  }, [])

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${visible ? 'show' : ''}`}
    >
      <div className="scroll-reveal-content">
        {children}
      </div>
    </div>
  )
}

export default ScrollReveal