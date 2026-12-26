import { useEffect, useState } from 'react'
import { UI } from '../data/menu'
import { IMAGES } from '../images'
import PlateArt from './PlateArt'

export default function ItemCard({ item, lang, index = 0 }) {
  const [missing, setMissing] = useState(false)

  const name = item.names[lang]
  const turkish = item.names[3]

  // Photo comes from src/images.js (files live in public/images/)
  const file = IMAGES[item.id]
  const src = file ? `${import.meta.env.BASE_URL}images/${file}` : null

  useEffect(() => { setMissing(false) }, [src])

  return (
    <li
      className="stagger group relative overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_18px_40px_-18px_rgba(61,10,19,.45)]"
      style={{ '--i': Math.min(index, 8) }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle,#fff_0,#f3e8d4_100%)]">
        {src && !missing ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <PlateArt item={item} />
        )}

        {/* Light sweep on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition duration-1000 group-hover:translate-x-full"
        />
      </div>

      {/* Gold-turquoise tile band */}
      <div
        aria-hidden
        className="h-1 origin-left scale-x-0 bg-gradient-to-r from-gold via-turq to-burg transition duration-500 group-hover:scale-x-100"
      />

      <div className="flex items-baseline gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-burg">
            {name}
          </h3>
          {lang !== 3 && turkish !== name && (
            <p className="text-sm italic text-mute">{turkish}</p>
          )}
        </div>

        <p className="whitespace-nowrap rounded-full bg-burg/5 px-3 py-1 font-serif text-2xl font-semibold text-burg transition duration-300 group-hover:bg-burg group-hover:text-cream">
          {item.price}
          <span className="ml-1 font-sans text-xs font-medium opacity-70">{UI.cur[lang]}</span>
        </p>
      </div>
    </li>
  )
}
