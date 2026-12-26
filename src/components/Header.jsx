
import { useLayoutEffect, useState } from 'react'

import { CATS, LANGS } from '../data/menu'
import { Tulip } from './Ornaments'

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
    <header className="sticky top-0 z-40 border-b border-gold2/60 bg-wine/95 text-cream shadow-[0_6px_24px_-10px_rgba(0,0,0,.5)] backdrop-blur-md">
      {/* Logo and language selector */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a
          href="#top"
          className="group flex items-center gap-2 font-serif text-2xl font-semibold italic tracking-wide"
        >
          <Tulip
            className="text-gold2 transition duration-500 group-hover:rotate-12 group-hover:scale-110"
            size={22}
          />
          <span className="shimmer-text">Bistro</span>
        </a>

        <div
          className="relative flex rounded-full border border-gold2/40 bg-black/15 p-0.5"
          role="group"
          aria-label="Language"
        >
          <span
            aria-hidden
            className={`absolute left-0.5 top-0.5 h-9 w-11 rounded-full bg-gradient-to-r from-gold to-gold2 transition-transform duration-500 ${EASE}`}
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
                  ? 'text-wine'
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
            className={`absolute top-0 h-full rounded-full bg-gradient-to-r from-gold to-gold2 shadow-md shadow-black/30 transition-[transform,width] duration-500 ${EASE}`}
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
                  ? 'border-transparent font-semibold text-wine'
                  : 'border-gold2/40 hover:border-gold2 hover:text-gold2'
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
