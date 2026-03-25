const stats = [
  { value: '1200+', label: 'Students Enrolled' },
  { value: 'CBSE', label: 'Board Affiliation' },
  { value: 'I–XII', label: 'Classes Offered' },
  { value: '100%', label: 'English Medium' },
  { value: 'Rohtas', label: 'District, Bihar' },
  { value: '24/7', label: 'Campus Security' },
]

export default function Stats() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500" />
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />
      <div className="orb w-64 h-64 bg-white top-[-30px] left-1/4 opacity-10" />
      <div className="orb w-48 h-48 bg-orange-800 bottom-[-20px] right-1/4 opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Buddha Mission School in Numbers</h2>
          <p className="text-orange-100 mt-2">A legacy of quality education in Sasaram</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="text-center backdrop-blur-md bg-white/15 border border-white/25 rounded-2xl p-5 hover:bg-white/25 transition-all duration-300 hover:scale-105"
            >
              <p className="text-3xl font-black text-white mb-1">{value}</p>
              <p className="text-xs text-orange-100 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
