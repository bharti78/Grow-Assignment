'use client'

import Script from 'next/script'
import { useEffect } from 'react'

export default function FontLoader() {
  useEffect(() => {
    // Add wf-loading class on mount - exact match
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('wf-loading')
    }
  }, [])

  return (
    <>
      <Script
        id="typekit-loader"
        src="//use.typekit.net/ik/MKo0s4tW_aprvHMbtJgoMo7uLcSPlojcLhb_AUHVjk9fen3gfFHN4UJLFRbh52jhWDjuZ2I3jDZyZeFcjA48wQ6U5AmqFe93FUGMJygcScmTZhyXOWs8pYblSY4zJ6Z1dagGZWJ7fbKj-sMMeMb6MKG4f4TTIMMjgkMfH6qJcAqbMg65JMJ7fbKd-sMMegI6MKGHfO1mMyMgeMb6MKGHfOzmMyMgeM96MKGHfOamMyMgeMS6MKGHfOnmMyMgeMt6MKGHfODmMyMgeMv6MKGHfO_mMyMgegI6MTMgN5Q5n6j.js"
        strategy="afterInteractive"
        onLoad={() => {
          try {
            if (typeof window !== 'undefined' && (window as any).Typekit) {
              (window as any).Typekit.load()
            }
            if (typeof document !== 'undefined') {
              document.documentElement.classList.remove('wf-loading')
            }
          } catch (e) {
            if (typeof document !== 'undefined') {
              document.documentElement.classList.remove('wf-loading')
            }
          }
        }}
      />
    </>
  )
}
