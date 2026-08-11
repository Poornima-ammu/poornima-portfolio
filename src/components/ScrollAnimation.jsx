import { useEffect, useRef } from 'react'

function ScrollAnimation({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current

    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.classList.add('scroll-visible')
          } else {
            element.classList.remove('scroll-visible')
          }
        })
      },
      {
        threshold: 0.15,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`scroll-animation ${className}`}
    >
      {children}
    </div>
  )
}

export default ScrollAnimation