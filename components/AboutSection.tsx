'use client'

import Image from 'next/image'
import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-gray-50"
      style={{ paddingTop: '0vmax', paddingBottom: '0vmax' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[70vh] lg:min-h-[500px] mobile-side-by-side">

        {/* MOBILE IMAGE - Shows first on mobile only */}
        <div className="lg:hidden">
          <ScrollAnimation delay={0.4} duration={0.8}>
            <div className="flex justify-center">
              <div className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
                <Image
                  src="/Dr. Maya Reynolds.png"
                  alt="Dr. Maya Reynolds"
                  fill
                  className="object-cover object-[center_20%]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* LEFT CONTENT */}
        <ScrollAnimation delay={0.2} duration={0.8}>
          <div className="flex flex-col justify-between h-full">

            {/* Text Content (with padding) */}
           <div className="flex-1 flex items-center justify-center px-4 lg:px-0">
  <div className="inline-block">

    {/* Heading (responsive) */}
    <h2
      className="mb-6 md:mb-10 text-[clamp(2rem,5vw,3.5rem)] font-serif text-center"
      style={{ color: '#223813' }}
    >
      About Dr. Maya Reynolds
    </h2>

    {/* Paragraph 1 */}
    <div
      className="text-[clamp(1rem,2.5vw,1.125rem)] leading-[1.6] md:leading-[1.8] text-center"
      style={{ color: '#223813' }}
    >
      <div>
        As a licensed clinical psychologist in Santa Monica, I specialize in helping adults who feel overwhelmed by anxiety, stress, or past trauma.
      </div>
    </div>

    {/* Spacing */}
    <div className="h-6" />

    {/* Paragraph 2 */}
    <div
      className="text-[clamp(1rem,2.5vw,1.125rem)] leading-[1.6] md:leading-[1.8] text-center"
      style={{ color: '#223813' }}
    >
      <div>
        My warm, collaborative approach integrates evidence-based methods like CBT, EMDR, and mindfulness to help you develop lasting relief and resilience.
      </div>
    </div>

  </div>
</div>




            {/* Divider + Button (NO padding here) */}
            <div className="w-full">
              <div
                className="w-full border-t"
                style={{ borderColor: '#223813' }}
              />

              <Link
                href="/contact"
                className="block w-full text-center text-[clamp(0.875rem,2vw,0.9rem)] py-4 md:py-3 transition-all duration-300 touch-target"
                style={{
                  fontFamily: 'var(--font-secondary)',
                  color: '#223813'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#111827'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#223813'
                }}
              >
                SCHEDULE CONSULTATION →
              </Link>
            </div>

          </div>
        </ScrollAnimation>

        {/* DESKTOP IMAGE - Hidden on mobile, shows on desktop */}
        <div className="hidden lg:block">
          <ScrollAnimation delay={0.4} duration={0.8}>
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image
                  src="/Dr. Maya Reynolds.png"
                  alt="Dr. Maya Reynolds"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollAnimation>
        </div>

      </div>
    </section>
  )
}
