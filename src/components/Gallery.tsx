import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

const images = [
  { src: 'https://buddhamissionschool.in/images/sch.JPG', alt: 'School Building', label: 'School Campus' },
  { src: 'https://buddhamissionschool.in/images/mis.JPG', alt: 'School Mission', label: 'Mission & Values' },
  { src: 'https://buddhamissionschool.in/images/princi.JPG', alt: 'Principal Office', label: "Principal's Office" },
  { src: 'https://buddhamissionschool.in/images/aca.png', alt: 'Academics', label: 'Academic Excellence' },
  { src: 'https://buddhamissionschool.in/images/act.PNG', alt: 'Activities', label: 'Student Activities' },
  { src: 'https://buddhamissionschool.in/images/stu.png', alt: 'Students', label: 'Our Students' },
]

const fallbacks = [
  'https://images.unsplash.com/photo-1592303773968-e3b5832dbc42?w=600&q=80',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80',
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="gallery" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/30 to-white dark:from-gray-900 dark:to-gray-950" />
      <div className="orb w-80 h-80 bg-orange-400 dark:bg-orange-600 bottom-0 left-0 opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
            Gallery
          </div>
          <h2 className="section-title">Life at Buddha Mission</h2>
          <p className="section-subtitle">
            A glimpse into our vibrant school community, events, and everyday moments of learning and growth.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative group cursor-pointer glass-card p-2 rounded-2xl overflow-hidden"
              onClick={() => setLightbox(idx)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-56 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbacks[idx]
                }}
              />
              <div className="absolute inset-2 rounded-xl bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
              </div>
              <p className="text-xs font-medium text-center text-gray-600 dark:text-gray-400 mt-2 pb-1">{img.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="glass-card p-3 rounded-3xl max-w-3xl w-full">
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = fallbacks[lightbox]
              }}
            />
            <p className="text-center font-medium text-gray-900 dark:text-white mt-3 pb-1">{images[lightbox].label}</p>
          </div>
        </div>
      )}
    </section>
  )
}
