'use client'

import Image from 'next/image'
import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex items-center justify-center pt-8 pb-2 sqs-section">
      <div className="sqs-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <ScrollAnimation delay={0.2} duration={0.8}>
            <div className="order-2 lg:order-1 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[150px] sm:max-w-sm lg:max-w-md aspect-[2/3] overflow-hidden arched-window">
                <svg width="0" height="0" style={{ position: 'absolute' }}>
                  <defs>
                    <clipPath id="arched-window-clip" clipPathUnits="objectBoundingBox">
                      <path d="M0.495,0 A0.505,0.336,0,0,0,0,0.329 V1 H1 V0.329 A0.505,0.336,0,0,0,0.495,0" />
                    </clipPath>
                  </defs>
                </svg>
                <Image
                  src="/download.jpg"
                  alt="Dr. Maya Reynolds - Professional Therapy"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  data-animation-role="image"
                />
              </div>
            </div>
          </ScrollAnimation>

          {/* Content */}
          <ScrollAnimation delay={0.4} duration={0.8}>
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <h1 className="mb-4 md:mb-6 leading-tight" style={{ 
                whiteSpace: 'pre-wrap',
                color: '#1a365d',
                fontFamily: 'Georgia, serif',
                fontWeight: '300',
                fontSize: 'clamp(2rem,6vw,3.5rem)'
              }}>
                Find Peace & Balance <br />
                <span className="font-normal" style={{ color: '#2c5282' }}>with Santa Monica Therapy</span>
              </h1>
              <p className="text-[clamp(1rem,3vw,1.25rem)] mb-6 md:mb-8" style={{ 
                whiteSpace: 'pre-wrap',
                color: '#4a5568',
                fontFamily: 'Inter, sans-serif',
                lineHeight: '1.6'
              }}>
                Licensed Clinical Psychologist specializing in anxiety, trauma, and burnout therapy for adults in Santa Monica, CA.
              </p>
              <Link
                href="/contact"
                className="inline-block px-6 md:px-8 py-3 md:py-3 text-center transition-all duration-300 hover:shadow-lg touch-target"
                style={{
                  backgroundColor: '#2c5282',
                  color: '#ffffff',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '500',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: 'clamp(0.875rem,2vw,1rem)'
                }}
                data-animation-role="button"
                data-alignment="center"
                data-button-size="medium"
              >
                Schedule Your Consultation
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
