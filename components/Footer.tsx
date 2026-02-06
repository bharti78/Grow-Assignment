'use client'

import Link from 'next/link'
import ScrollAnimation from './ScrollAnimation'

export default function Footer() {
  return (
    <footer
      className="sections"
      id="footer-sections"
      style={{ backgroundColor: '#f4efe7' }}
    >
      {/* TOP FOOTER */}
      <section className="page-section py-14 md:py-16 lg:py-20 sqs-section">
        <div className="sqs-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-12">

            {/* CONTACT */}
            <ScrollAnimation delay={0.2} duration={0.8}>
              <div className="text-center md:text-left space-y-3">
                <h3
                  className="text-[1.35rem] md:text-[1.5rem]"
                  style={{ color: '#223813' }}
                >
                  Dr. Maya Reynolds, PsyD
                </h3>

                <p
                  className="text-[0.95rem] leading-[1.7]"
                  style={{ color: '#223813' }}
                >
                  123th Street 45 W<br />
                  Santa Monica, CA 90401
                </p>

                <p className="text-[0.95rem] leading-[1.7]">
                  <a
                    href="mailto:dr.maya.reynolds@example.com"
                    className="underline"
                    style={{ color: '#223813' }}
                  >
                    dr.maya.reynolds@example.com
                  </a>
                  <br />
                  <a
                    href="tel:3105555555"
                    className="underline"
                    style={{ color: '#223813' }}
                  >
                    (310) 555-5555
                  </a>
                </p>
              </div>
            </ScrollAnimation>

            {/* HOURS */}
            <ScrollAnimation delay={0.3} duration={0.8}>
              <div className="text-center md:text-left space-y-3">
                <h4
                  className="text-[1.15rem] md:text-[1.25rem]"
                  style={{ color: '#223813' }}
                >
                  Hours
                </h4>

                <p
                  className="text-[0.95rem] leading-[1.7]"
                  style={{ color: '#223813' }}
                >
                  Monday – Thursday<br />
                  9am – 6pm<br />
                  Friday<br />
                  9am – 4pm
                </p>

                <p className="text-[0.9rem] italic">
                  Weekend sessions available by request
                </p>
              </div>
            </ScrollAnimation>

            {/* LINKS */}
            <ScrollAnimation delay={0.4} duration={0.8}>
              <div className="text-center md:text-right space-y-3">
                <h4
                  className="text-[1.15rem] md:text-[1.25rem]"
                  style={{ color: '#223813' }}
                >
                  Find
                </h4>

                <div
                  className="text-[0.95rem] leading-[1.9]"
                  style={{ color: '#223813' }}
                >
                  <Link href="#about" className="underline block">
                    About
                  </Link>
                  <Link href="#services" className="underline block">
                    Services
                  </Link>
                  <Link href="#faq" className="underline block">
                    FAQ
                  </Link>
                  <Link href="/contact" className="underline block">
                    Contact
                  </Link>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* BOTTOM FOOTER */}
      <section
        className="page-section py-10 md:py-14 sqs-section"
        style={{ backgroundColor: '#e3ddd4' }}
      >
        <div className="sqs-container">
          <ScrollAnimation delay={0.2} duration={0.8}>
            <div className="text-center space-y-3">

              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[0.8rem]">
                <Link href="/privacy-policy" className="underline">
                  Privacy & Cookies
                </Link>
                <Link href="/good-faith-estimate" className="underline">
                  Good Faith Estimate
                </Link>
                <Link href="/terms-conditions" className="underline">
                  Terms
                </Link>
                <Link href="/disclaimer" className="underline">
                  Disclaimer
                </Link>
              </div>

              <p className="text-[0.8rem]">
                Website Template Credits:{' '}
                <a
                  href="https://www.gobloomcreative.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Go Bloom Creative
                </a>
              </p>

              <p className="text-[0.85rem] mt-4">
                © 2024 Dr. Maya Reynolds, PsyD<br />
                Licensed Clinical Psychologist
              </p>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </footer>
  )
}
