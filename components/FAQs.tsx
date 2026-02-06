'use client'

import { useState } from 'react'
import Image from 'next/image'
import ScrollAnimation from './ScrollAnimation'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What issues do you help with?',
    answer:
      'I specialize in helping adults who struggle with anxiety, panic attacks, trauma and PTSD, and professional burnout. Many of my clients are high-achieving professionals who feel overwhelmed despite external success. I also work with perfectionism, life transitions, and stress management. My practice in Santa Monica serves clients throughout California via both in-person and telehealth sessions.',
  },
  {
    question: 'What therapeutic approaches do you use?',
    answer:
      "I integrate evidence-based approaches including Cognitive Behavioral Therapy (CBT), EMDR for trauma processing, and mindfulness-based techniques. My approach is warm, collaborative, and grounded in neuroscience. I tailor treatment to your specific needs, whether that's processing past experiences with EMDR, managing anxiety with CBT, or developing sustainable coping strategies for burnout and stress.",
  },
  {
    question: 'How do I get started with therapy?',
    answer:
      "Getting started is simple. First, we'll have a free 15-minute consultation call to discuss your needs and ensure we're a good fit. If we decide to work together, we'll schedule your first session at my Santa Monica office or via secure telehealth. I'm currently accepting new clients and offer both in-person and online sessions for your convenience.",
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className="
        page-section full-bleed-section background-width--full-bleed content-width--wide
        py-20 sm:py-24 lg:py-28
      "
      style={{ backgroundColor: '#ffffff', minHeight: '95vh' }}
    >
      <div className="sqs-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">

          {/* IMAGE */}
          <ScrollAnimation delay={0.2} duration={0.8}>
            <div className="flex justify-center">
              <div
                className="
                  relative overflow-hidden
                  w-[55vw] h-[300px]        /* mobile: smaller */
                  sm:w-[60vw] sm:h-[360px]
                  md:w-[387px] md:h-[580px] /* desktop original */
                "
                style={{
                  clipPath: 'url(#arched-window-clip-faq)',
                  WebkitClipPath: 'url(#arched-window-clip-faq)',
                }}
              >
                <svg width="0" height="0" style={{ position: 'absolute' }}>
                  <defs>
                    <clipPath id="arched-window-clip-faq" clipPathUnits="objectBoundingBox">
                      <path d="M0.495,0 A0.505,0.336,0,0,0,0,0.329 V1 H1 V0.329 A0.505,0.336,0,0,0,0.495,0" />
                    </clipPath>
                  </defs>
                </svg>

                <Image
                  src="/office2.jpeg"
                  alt="Therapy Office"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 55vw, (max-width: 1024px) 50vw, 387px"
                />
              </div>
            </div>
          </ScrollAnimation>

          {/* FAQ CONTENT */}
          <ScrollAnimation delay={0.2} duration={0.8}>
            <div className="max-w-[42rem] space-y-8">

              <h2
                style={{
                  color: '#223813',
                  fontSize: 'clamp(2rem,4vw,2.5rem)',
                  marginBottom: '1.5rem',
                }}
              >
                FAQs
              </h2>

              <ul style={{ borderTop: '1px solid #223813' }}>
                {faqs.map((faq, index) => (
                  <li key={index} className="border-b border-[#223813]">

                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full flex items-start gap-4 py-5 text-left"
                    >
                      {/* PLUS ICON */}
                      <div className="relative w-4 h-4 mt-2 shrink-0">
                        <span className="absolute w-4 h-[1px] bg-[#223813] top-1/2 left-0" />
                        <span
                          className={`absolute w-4 h-[1px] bg-[#223813] top-1/2 left-0 transition-transform duration-300 ${
                            openIndex === index ? 'rotate-0' : 'rotate-90'
                          }`}
                        />
                      </div>

                      <span
                        style={{
                          fontSize: 'clamp(1.4rem,3vw,2rem)',
                          lineHeight: 1.35,
                          color: '#223813',
                          fontFamily: 'adobe-caslon-pro, serif',
                        }}
                      >
                        {faq.question}
                      </span>
                    </button>

                    {openIndex === index && (
                      <div className="pl-8 pb-6 max-w-[460px]">
                        <p
                          style={{
                            fontSize: 'clamp(1rem,2.4vw,1.1rem)',
                            lineHeight: 1.7,
                            color: '#223813',
                          }}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
