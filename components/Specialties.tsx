'use client'

import Image from 'next/image'
import ScrollAnimation from './ScrollAnimation'

interface Specialty {
  title: string
  description: string
  imageUrl: string
}

const specialties: Specialty[] = [
  {
    title: 'Anxiety & Panic',
    description:
      "If you're constantly worrying, feeling on edge, or experiencing panic attacks, I can help. Using evidence-based approaches like CBT and mindfulness, we'll work together to calm your nervous system and build lasting coping skills for anxiety relief in Santa Monica.",
    imageUrl: '/ANXIETY.jpg',
  },
  {
    title: 'Trauma & EMDR',
    description:
      'Past experiences can continue to affect your present life. I specialize in trauma-informed therapy and EMDR to help you process traumatic memories safely, reduce their emotional impact, and reclaim your sense of safety and wellbeing.',
    imageUrl: '/EMDR Intensives with Rebecca Shaw.jpg',
  },
  {
    title: 'Professional Burnout',
    description:
      'High-achieving professionals often feel exhausted despite external success. I help entrepreneurs, creatives, and professionals in Santa Monica overcome burnout, perfectionism, and chronic stress to develop more sustainable ways of living and working.',
    imageUrl:
      '/Avoiding Burnout_ Implementing Work-Life Balance Through Workplace Wellness Training.jpg',
  },
]

export default function Specialties() {
  return (
    <section
      id="services"
      className="py-12 md:py-16 lg:py-20 sqs-section"
      style={{
        paddingTop: '4vmax',
        paddingBottom: '4vmax',
        backgroundColor: '#edf2f7',
      }}
    >
      <div className="sqs-container">
        <ScrollAnimation delay={0.2} duration={0.8}>
          <h2
            className="text-center mb-8 md:mb-12 lg:mb-16"
            style={{
              paddingBottom: '30px',
              whiteSpace: 'pre-wrap',
              color: '#1a365d',
              fontFamily: 'Georgia, serif',
              fontWeight: '300',
              fontSize: 'clamp(1.75rem,4vw,2.5rem)',
            }}
          >
            Specialized Therapy Services in Santa Monica
          </h2>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 items-stretch">
          {specialties.map((specialty, index) => {
            const isTrauma = specialty.title === 'Trauma & EMDR'

            return (
              <ScrollAnimation
                key={index}
                delay={0.3 + index * 0.1}
                duration={0.8}
              >
                <div
                  className="transition-shadow hover:shadow-lg flex flex-col"
                  style={{
                    padding:
                      'clamp(24px,4vw,48px) clamp(20px,3vw,40px) clamp(40px,5vw,80px)',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    boxShadow:
                      '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  {/* CONTENT */}
                  <h3
                    className="mb-3 md:mb-4"
                    style={{
                      fontSize: 'clamp(1.25rem,3vw,1.5rem)',
                      color: '#1a365d',
                      fontFamily: 'Georgia, serif',
                      fontWeight: '400',
                    }}
                  >
                    {specialty.title}
                  </h3>

                  <p
                    className="leading-relaxed mb-6 md:mb-8"
                    style={{
                      fontSize: 'clamp(0.875rem,2vw,0.95rem)',
                      maxWidth: '32rem',
                      color: '#4a5568',
                      fontFamily: 'Inter, sans-serif',
                      lineHeight: '1.6',
                    }}
                  >
                    {specialty.description}
                  </p>

                  {/* IMAGE */}
                  <div
                    className="relative rounded-full overflow-hidden mt-auto"
                    style={{
                      width: 'min(30vw, 260px)',
                      height: 'min(30vw, 260px)',
                      alignSelf: 'center',
                    }}
                  >
                    <Image
                      src={specialty.imageUrl}
                      alt={specialty.title}
                      fill
                      className="object-cover"
                      style={{
                        objectFit: 'cover',
                        objectPosition: isTrauma
                          ? 'center top'
                          : 'center',
                      }}
                      sizes="(max-width: 768px) 80vw, (max-width: 1024px) 40vw, 33vw"
                    />
                  </div>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
