import { Library, FlaskConical, Dumbbell, Wifi, Shield, Bus } from 'lucide-react'

const facilities = [
  { icon: Library, title: 'Library', desc: 'Vast collection of books, journals, and digital resources for all grades.' },
  { icon: FlaskConical, title: 'Laboratories', desc: 'Fully equipped Science, Computer, and Language laboratories.' },
  { icon: Dumbbell, title: 'Sports Ground', desc: 'Large playground with facilities for cricket, football, athletics, and more.' },
  { icon: Wifi, title: 'Smart Classrooms', desc: 'Technology-enabled classrooms for interactive and engaging learning.' },
  { icon: Shield, title: 'Safe Campus', desc: '24/7 CCTV surveillance and trained security staff for student safety.' },
  { icon: Bus, title: 'Transport', desc: 'School bus facility covering major routes across Sasaram and Rohtas.' },
]

export default function Campus() {
  return (
    <section id="campus" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-gray-950" />
      <div className="orb w-96 h-96 bg-amber-300 dark:bg-amber-600 top-1/2 right-[-100px] opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
            Our Campus
          </div>
          <h2 className="section-title">A World-Class Learning Environment</h2>
          <p className="section-subtitle">
            Our campus is designed to inspire curiosity, foster creativity, and provide every resource needed for academic excellence.
          </p>
        </div>

        {/* Campus Images */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          <div className="glass-card p-2 rounded-2xl md:col-span-2 overflow-hidden group">
            <img
              src="https://buddhamissionschool.in/images/sch.JPG"
              alt="School Building"
              className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1592303773968-e3b5832dbc42?w=900&q=80'
              }}
            />
          </div>
          <div className="flex flex-col gap-4">
            <div className="glass-card p-2 rounded-2xl overflow-hidden group flex-1">
              <img
                src="https://buddhamissionschool.in/images/act.PNG"
                alt="Student Activities"
                className="w-full h-full min-h-28 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=500&q=80'
                }}
              />
            </div>
            <div className="glass-card p-2 rounded-2xl overflow-hidden group flex-1">
              <img
                src="https://buddhamissionschool.in/images/stu.png"
                alt="Students"
                className="w-full h-full min-h-28 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80'
                }}
              />
            </div>
          </div>
        </div>

        {/* Facility Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-6 rounded-2xl flex gap-4 hover:scale-105 transition-all duration-300 hover:shadow-xl group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
