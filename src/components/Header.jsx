
import { useLayoutEffect, useState } from 'react'

import { CATS, LANGS } from '../data/menu'

const EASE = 'ease-[cubic-bezier(.4,0,.2,1)]'

export default function Header({
  lang,
  contentLang,
  active,
  onLang,
  onNav,
}) {
  const [pill, setPill] = useState({
    left: 0,
    width: 0,
  })

  // Position the category navigation indicator
  useLayoutEffect(() => {
    const place = () => {
      const chip = document.getElementById('chip-' + active)

      if (!chip) return

      setPill({
        left: chip.offsetLeft,
        width: chip.offsetWidth,
      })

      const nav = chip.closest('nav')

      nav?.scrollTo({
        left:
          chip.offsetLeft -
          nav.clientWidth / 2 +
          chip.offsetWidth / 2,
        behavior: 'smooth',
      })
    }

    place()

    window.addEventListener('resize', place)

    return () => {
      window.removeEventListener('resize', place)
    }
  }, [active, contentLang])

  return (
    <header className="sticky top-0 z-40 border-b border-gold bg-[#5a1722] text-cream">
      {/* Logo and language selector */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-wide"
        >
          Bistro
        </a>

        <div
          className="relative flex rounded-full border border-gold/40 p-0.5"
          role="group"
          aria-label="Language"
        >
          <span
            aria-hidden
            className={`absolute left-0.5 top-0.5 h-9 w-11 rounded-full bg-gold transition-transform duration-500 ${EASE}`}
            style={{
              transform: `translateX(${lang * 100}%)`,
            }}
          />

          {LANGS.map((language, index) => (
            <button
              key={language.code}
              aria-pressed={index === lang}
              onClick={() => onLang(index)}
              className={`relative z-10 h-9 w-11 rounded-full text-xs font-semibold transition-colors duration-500 ${
                index === lang
                  ? 'text-black'
                  : 'text-cream'
              }`}
            >
              {language.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category navigation */}
      <nav
        className="no-scrollbar mx-auto max-w-6xl overflow-x-auto px-4 pb-3"
        aria-label="Menu"
      >
        <div className="relative flex w-max gap-2">
          <span
            aria-hidden
            className={`absolute top-0 h-full rounded-full bg-gold transition-[transform,width] duration-500 ${EASE}`}
            style={{
              width: pill.width,
              transform: `translateX(${pill.left}px)`,
            }}
          />

          {CATS.map((category) => (
            <a
              key={category.id}
              id={'chip-' + category.id}
              href={'#' + category.id}
              onClick={(e) => {
                e.preventDefault()
                onNav(category.id)
              }}
              className={`relative z-10 flex-none rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-500 ${
                active === category.id
                  ? 'border-transparent font-semibold text-black'
                  : 'border-gold/50'
              }`}
            >
              {category.title[contentLang]}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
