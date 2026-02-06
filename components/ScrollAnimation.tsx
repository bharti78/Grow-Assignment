'use client'

import { useEffect, useRef, ReactNode, useState } from 'react'

interface ScrollAnimationProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
}

export default function ScrollAnimation({ 
  children, 
  className = '',
  delay = 0.6,
  duration = 0.8
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const currentRef = ref.current
    if (!currentRef) return

    // Check if element is already visible on mount
    const rect = currentRef.getBoundingClientRect()
    const isInViewport = rect.top < window.innerHeight && rect.bottom > 0
    
    if (isInViewport) {
      // Small delay to ensure styles are applied
      setTimeout(() => {
        setIsVisible(true)
      }, 100)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    observer.observe(currentRef)

    return () => {
      observer.unobserve(currentRef)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`scroll-animate ${isVisible ? 'animate-in' : ''} ${className}`}
      style={{
        '--animation-delay': `${delay}s`,
        '--animation-duration': `${duration}s`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  )
}
