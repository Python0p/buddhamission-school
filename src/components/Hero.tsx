import { ArrowRight, ChevronDown } from 'lucide-react'
import { useState, useEffect } from 'react'

const slides = [
  {
    img: 'https://buddhamissionschool.in/images/sch.JPG',
    fallback: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1400&q=80',
    heading: 'Welcome to Buddha Mission School',
    sub: 'Co-educational · English Medium · CBSE Affiliated',
  },
  {
    img: 'https://buddhamissionschool.in/images/mis.JPG',
    fallback: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80',
    heading: 'Nurturing Young Minds',
    sub: 'Holistic education combining academics, values & character',
  },
  {
    img: 'https://buddhamissionschool.in/images/act.PNG',
    fallback: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1400&q=80',
    heading: 'Excellence Beyond Classrooms',
    sub: 'Sports, Arts, Science & Co-curricular Activities',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative">
      {/* ── Hero Slider ── */}
      <div className="relative h-[75vh] md:h-[82vh] overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={slide.img}
              alt={slide.heading}
              className="w-full h-full object-cover object-center"
              onError={(e) => { (e.target as HTMLImageElement).src = slide.fallback }}
            />
            {/* Dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        ))}

        {/* Slide Content */}
        <div className="absolute inset-0 flex flex-col justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <div
                key={current}
                className="animate-slide-up"
              >
                <p className="text-orange-400 font-semibold text-sm md:text-base tracking-widest uppercase mb-3">
                  {slides[current].sub}
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 drop-shadow-lg">
                  {slides[current].heading}
                </h1>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-lg shadow-orange-600/30 hover:shadow-orange-600/50 hover:scale-105"
                >
                  Apply for Admission <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  Know More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-orange-500' : 'w-2 bg-white/40 hover:bg-white/60'}`}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-1 opacity-60">
          <span className="text-white text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 text-white animate-bounce" />
        </div>
      </div>

    </section>
  )
}
