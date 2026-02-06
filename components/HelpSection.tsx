'use client'

import Image from 'next/image'
import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function HelpSection() {
  const challenges = [
    'Constant worry, anxiety, or panic attacks',
    'Feeling overwhelmed by stress or burnout',
    'Difficulty processing past traumatic experiences',
    'Trouble sleeping or feeling constantly on edge',
    'Perfectionism and high internal pressure',
  ]

  return (
    <section
      className="py-0"
      style={{ backgroundColor: '#c9c8b0ff' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-stretch min-h-[90vh] lg:min-h-screen">
        {/* Image – full height on left, flush with viewport */}
        <div className="relative h-[40vh] lg:h-full">
          <Image
            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/a77b422e-33ac-47b2-825f-293d33884041/valeriia-miller-5jR4rAMs5tk-unsplash+%281%29.jpg"
            alt="Help"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>

        {/* Content on right */}
        <ScrollAnimation delay={0.3} duration={0.8}>
          <div className="flex flex-col justify-between h-full relative">
            {/* Text content with padding */}
            <div className="px-6 md:px-8 lg:px-24 py-12 md:py-16 lg:max-w-2xl lg:ml-auto">
              <h2
                className="mb-4 md:mb-6"
                style={{ 
                  whiteSpace: 'pre-wrap', 
                  color: '#223813',
                  fontSize: 'clamp(1.5rem,4vw,2rem)',
                  lineHeight: '1.3'
                }}
              >
                You don&apos;t have to face anxiety <em className="not-italic font-normal">alone</em>.
              </h2>
              <p
                className="text-[clamp(0.875rem,2vw,1rem)] mb-6 md:mb-8"
                style={{ whiteSpace: 'pre-wrap', color: '#223813' }}
              >
                I help adults in Santa Monica who are struggling with:
              </p>

              <ul className="mb-6 md:mb-8 space-y-2 md:space-y-3 text-[clamp(0.875rem,2vw,0.95rem)]" data-rte-list="default" style={{ listStyleType: 'disc', paddingLeft: 'clamp(20px,4vw,30px)', marginLeft: '0px' }}>
                {challenges.map((challenge, index) => (
                  <li key={index} style={{ 
                    color: '#223813',
                    marginBottom: 'clamp(6px,2vw,8px)',
                    fontSize: 'clamp(0.875rem,2vw,0.95rem)',
                    lineHeight: '1.5',
                    textAlign: 'left',
                    listStylePosition: 'outside'
                  }}>
                    {challenge}
                  </li>
                ))}
              </ul>

              <p
                className="text-[clamp(0.875rem,2vw,1rem)]"
                style={{ whiteSpace: 'pre-wrap', color: '#223813' }}
              >
                With evidence-based therapy and compassionate support, we&apos;ll work together to help you find relief and build lasting resilience.
              </p>
            </div>

            {/* Divider line and centered link at bottom - full width */}
            <div className="mt-auto">
              <div
                className="w-full"
                style={{ borderTop: '1px solid #223813' }}
              />
              <Link
                href="/contact"
                className="block text-center text-[clamp(0.875rem,2vw,0.9rem)] tracking-normal py-4 md:py-3 transition-all duration-300 hover:bg-gray-900 touch-target"
                style={{ fontFamily: 'var(--font-secondary)', fontWeight: 'normal', color: '#223813' }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.color = 'white';
                  target.style.backgroundColor = '#111827';
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.color = '#223813';
                  target.style.backgroundColor = 'transparent';
                }}
              >
                START HEALING &rarr;
              </Link>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
