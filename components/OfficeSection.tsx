'use client'

import Image from 'next/image'
import ScrollAnimation from './ScrollAnimation'

export default function OfficeSection() {
  return (
    <section
      className="py-12 md:py-16 lg:py-20 sqs-section"
      style={{ backgroundColor: '#f4efe7' }}
    >
      <div className="sqs-container">

        {/* TOP TEXT */}
        <ScrollAnimation delay={0.2} duration={0.8}>
          <div className="text-center mb-16">
            <h2
              style={{
                color: '#223813',
                fontFamily: 'adobe-caslon-pro, serif',
                fontWeight: '400',
                fontSize: '3rem',
                marginBottom: '1.5rem',
                lineHeight: '1.2',
              }}
            >
              A Calm Space for Healing
            </h2>

            <p
              style={{
                color: '#223813',
                fontFamily:
                  'proxima-nova, -apple-system, BlinkMacSystemFont, sans-serif',
                fontSize: '1.1rem',
                lineHeight: '1.7',
                maxWidth: '700px',
                margin: '0 auto',
              }}
            >
              Step into a space designed for your comfort and healing. Located in
              Santa Monica, my office provides a peaceful, private environment
              where you can feel safe to explore your thoughts and feelings.
            </p>
          </div>
        </ScrollAnimation>

        {/* IMAGES GRID */}
        <ScrollAnimation delay={0.3} duration={0.8}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-16 max-w-5xl mx-auto">

            {/* LEFT IMAGE */}
            <div>
              <div className="relative rounded-lg overflow-hidden mb-4">
                <div
                  className="relative h-[260px] md:h-[400px]"
                  style={{ aspectRatio: '4 / 3' }}
                >
                  <Image
                    src="/office1.jpeg"
                    alt="Main Counseling Room"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-white text-sm">
                      A peaceful environment for your comfort
                    </p>
                  </div>
                </div>
              </div>

              <p
                style={{
                  color: '#223813',
                  fontFamily:
                    'proxima-nova, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                }}
              >
                Our main counseling room features comfortable seating, natural
                light, and calming decor designed to help you feel at ease.
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div>
              <div className="relative rounded-lg overflow-hidden mb-4">
                <div
                  className="relative h-[260px] md:h-[400px]"
                  style={{ aspectRatio: '4 / 3' }}
                >
                  <Image
                    src="/office2.jpeg"
                    alt="Private Consultation Space"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-white text-sm">
                      A welcoming space for your healing
                    </p>
                  </div>
                </div>
              </div>

              <p
                style={{
                  color: '#223813',
                  fontFamily:
                    'proxima-nova, -apple-system, BlinkMacSystemFont, sans-serif',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                }}
              >
                This inviting space includes thoughtful details like plants,
                books, and warm lighting.
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* FEATURES */}
        <ScrollAnimation delay={0.4} duration={0.8}>
          <div className="text-center">
            <h3
              style={{
                color: '#223813',
                fontWeight: '600',
                fontSize: '1.15rem',
                marginBottom: '2rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              What Makes Our Space Special
            </h3>

            <div className="max-w-5xl mx-auto space-y-4 md:space-y-0 md:grid md:grid-cols-3 md:gap-10">
              {[
                'Soft natural light and warm tones that help you feel grounded.',
                'A private, confidential setting where you can speak openly.',
                'Comfortable seating and calming decor that support relaxation.',
              ].map((text, i) => (
                <div
                  key={i}
                  className="
                    flex items-start gap-4
                    bg-white/70 p-4 rounded-xl
                    md:bg-transparent md:p-0
                    md:flex-col md:items-center
                  "
                >
                  {/* NUMBER */}
                  <div
                    className="
                      w-10 h-10 flex items-center justify-center rounded-full
                      md:w-14 md:h-14
                    "
                    style={{
                      backgroundColor: '#0898daff',
                      color: '#fff',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                    }}
                  >
                    {i + 1}
                  </div>

                  {/* TEXT */}
                  <p
                    className="text-left md:text-center mt-0 md:mt-4"
                    style={{
                      color: '#223813',
                      fontSize: '0.98rem',
                      lineHeight: '1.7',
                    }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollAnimation>

      </div>
    </section>
  )
}
