'use client'

import { useEffect } from 'react'

export default function AnimationInit() {
  useEffect(() => {
    // Initialize animations for elements with data-animation-role
    const animateElements = document.querySelectorAll('[data-animation-role]')
    
    if (animateElements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    animateElements.forEach((el) => {
      observer.observe(el)
    })

    return () => {
      animateElements.forEach((el) => {
        observer.unobserve(el)
      })
    }
  }, [])

  return null
}
