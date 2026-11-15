
import { useEffect, useState } from 'react'
import { ArrowUp, Camera, Check } from 'lucide-react'
import { CATS, LANGS, UI } from "../data/menu";
import PlateArt from "./PlateArt";

export default function ItemCard({
  item,
  lang,
  edit = false,
  photo,
  onPhoto,
}) {
  const [missing, setMissing] = useState(false)

  const name = item.names[lang]
  const turkish = item.names[3]

  const src =
    photo ||
    item.image ||
    `${import.meta.env.BASE_URL}images/${item.id}.jpg`

  useEffect(() => {
    setMissing(false)
  }, [src])

  const handleUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file || !onPhoto) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhoto(item.id, reader.result)
      }
    }

    reader.onerror = () => alert('Could not read the image.')

    reader.readAsDataURL(file)
    event.target.value = ''
  }

  return (
    <li className="group overflow-hidden border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">

      <div className="relative aspect-[4/3] overflow-hidden">

        {missing ? (
          <PlateArt kind={item.art} color={item.color} />
        ) : (
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        {edit && (
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/50">

            <label className="cursor-pointer rounded-full bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-white">
              Change Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUpload}
              />
            </label>

            {photo && (
              <button
                type="button"
                onClick={() => onPhoto?.(item.id, null)}
                className="rounded-full bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
              >
                Remove
              </button>
            )}

          </div>
        )}
      </div>

      <div className="flex items-baseline gap-3 p-4">
        <div className="min-w-0 flex-1">

          <h3 className="font-serif text-2xl leading-tight">
            {name}
          </h3>

          {lang !== 3 && turkish !== name && (
            <p className="text-sm italic text-mute">
              {turkish}
            </p>
          )}

        </div>

        <p className="whitespace-nowrap font-serif text-2xl font-semibold text-burg">
          {item.price}
          <span className="ml-1 font-sans text-xs font-medium text-mute">
            {UI.cur[lang]}
          </span>
        </p>
      </div>

    </li>
  )
}
