'use client'

import Image from 'next/image'
import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function LilacIntro() {
  return (
    <section
      className="
        w-full
        min-h-[110svh] lg:min-h-[120vh]
        flex items-center
      "
      style={{ backgroundColor: '#f7fafc' }}
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6">
        <div
          className="
            grid grid-cols-1 lg:grid-cols-2
            gap-8 sm:gap-12 lg:gap-20
            items-center
          "
        >

          {/* RIGHT — IMAGE (TOP ON MOBILE) */}
          <div className="flex justify-center order-1 lg:order-2">
            <ScrollAnimation delay={0.4} duration={0.8}>
              <div className="relative">

                {/* ARCH IMAGE */}
                <div
                  className="
                    relative
                    w-[200px] h-[300px]
                    sm:w-[260px] sm:h-[380px]
                    lg:w-[360px] lg:h-[580px]
                    overflow-hidden
                    bg-white
                  "
                  style={{ borderRadius: '220px 220px 0 0' }}
                >
                  <Image
                    src="/Dr. Maya Reynolds.png"
                    alt="Dr. Maya Reynolds"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 80vw, 40vw"
                  />
                </div>

                {/* CIRCLE IMAGE */}
                <div
                  className="
                    absolute
                    w-[100px] h-[100px]
                    sm:w-[160px] sm:h-[160px]
                    lg:w-[260px] lg:h-[260px]
                    -bottom-6 -right-4
                    sm:-bottom-12 sm:-right-10
                    lg:-bottom-20 lg:-right-20
                    overflow-hidden
                    border-[3px] border-white
                  "
                  style={{ borderRadius: '50%' }}
                >
                  <Image
                    src="/stratoscope.jpg"
                    alt="White Lilac"
                    fill
                    className="object-cover"
                  />
                </div>

              </div>
            </ScrollAnimation>
          </div>

          {/* LEFT — TEXT (BOTTOM ON MOBILE) */}
          <div className="order-2 lg:order-1">
            <ScrollAnimation delay={0.2} duration={0.8}>
              <h2
                className="mb-6 text-center lg:text-left"
                style={{
                  color: '#1a365d',
                  fontSize: 'clamp(2rem,5vw,3.25rem)',
                  lineHeight: 1.2,
                  fontFamily: 'Georgia, serif',
                  fontWeight: '300'
                }}
              >
                Hi, I&apos;m Dr. Maya Reynolds.
              </h2>

              <p
                className="text-center lg:text-left max-w-lg mx-auto lg:mx-0"
                style={{
                  color: '#4a5568',
                  fontSize: 'clamp(1rem,3vw,1.15rem)',
                  lineHeight: 1.6,
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                I&apos;m a licensed clinical psychologist based in Santa Monica,
                California, offering therapy for adults who feel overwhelmed
                by anxiety, stress, or the lingering effects of past experiences.
              </p>

              <p
                className="mt-4 text-center lg:text-left max-w-lg mx-auto lg:mx-0"
                style={{
                  color: '#4a5568',
                  fontSize: 'clamp(1rem,3vw,1.15rem)',
                  lineHeight: 1.6,
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                I take a warm, collaborative, and grounded approach to therapy,
                integrating evidence-based methods like CBT, EMDR, and mindfulness
                to help you find lasting relief.
              </p>

              <div className="mt-8 lg:mt-10 text-center lg:text-left">
                <Link
                  href="/contact"
                  className="inline-block px-6 sm:px-8 py-2 sm:py-3 text-sm transition-all duration-300"
                  style={{
                    border: '2px solid #2c5282',
                    color: '#2c5282',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: '500',
                    borderRadius: '8px'
                  }}
                >
                  LET&apos;S CHAT →
                </Link>
              </div>
            </ScrollAnimation>
          </div>

        </div>
      </div>
    </section>
  )
}
