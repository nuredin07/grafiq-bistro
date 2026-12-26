import { useEffect, useState } from 'react'
import { UI } from '../data/menu'
import { IMAGES } from '../images'
import PlateArt from './PlateArt'   



export default function ItemCard({ item, lang }) {
  const [missing, setMissing] = useState(false)

  const name = item.names[lang]
  const turkish = item.names[3]

  // Photo comes from src/data/images.js (files live in public/images/)
  const file = IMAGES[item.id]
  const src = file ? `${import.meta.env.BASE_URL}images/${file}` : null

  useEffect(() => { setMissing(false) }, [src])

  

  return (
    <li className="group overflow-hidden border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden">
        {src && !missing ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <PlateArt item={item} />
        )}
      </div>

      <div className="flex items-baseline gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-2xl leading-tight">{name}</h3>
          {lang !== 3 && turkish !== name && (
            <p className="text-sm italic text-mute">{turkish}</p>
          )}
        </div>

        <p className="whitespace-nowrap font-serif text-2xl font-semibold text-burg">
          {item.price}
          <span className="ml-1 font-sans text-xs font-medium text-mute">{UI.cur[lang]}</span>
        </p>
      </div>
    </li>

    
  ) 
}