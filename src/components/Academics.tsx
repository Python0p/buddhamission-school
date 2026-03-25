import { BookOpen, FlaskConical, Calculator, Globe, Palette, Dumbbell, Music, Monitor } from 'lucide-react'

const programs = [
  {
    icon: BookOpen,
    title: 'Primary School',
    grades: 'Class I – V',
    desc: 'Strong foundational learning with focus on languages, mathematics, and environmental science.',
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-500/10',
  },
  {
    icon: Globe,
    title: 'Upper Primary',
    grades: 'Class VI – VIII',
    desc: 'NCERT curriculum building analytical skills across Sciences, Social Studies, and Languages.',
    color: 'from-green-400 to-green-600',
    bg: 'bg-green-50 dark:bg-green-500/10',
  },
  {
    icon: Calculator,
    title: 'Secondary',
    grades: 'Class IX – X',
    desc: 'CBSE Board preparation with comprehensive coverage of core subjects and examination skills.',
    color: 'from-orange-400 to-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-500/10',
  },
  {
    icon: FlaskConical,
    title: 'Senior Secondary',
    grades: 'Class XI – XII',
    desc: 'Science, Commerce, and Arts streams under CBSE with career-focused academic guidance.',
    color: 'from-purple-400 to-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-500/10',
  },
]

const activities = [
  { icon: Dumbbell, label: 'Sports & Athletics' },
  { icon: Palette, label: 'Art & Craft' },
  { icon: Music, label: 'Music & Dance' },
  { icon: Monitor, label: 'Computer Lab' },
]

export default function Academics() {
  return (
    <section id="academics" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 to-white dark:from-gray-900 dark:to-gray-950" />
      <div className="orb w-80 h-80 bg-orange-300 dark:bg-orange-700 top-0 left-0 opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
            Academics
          </div>
          <h2 className="section-title">World-Class Curriculum</h2>
          <p className="section-subtitle">
            CBSE-affiliated academics from Class I to XII with NCERT standards, preparing students for excellence in every field.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {programs.map((p) => (
            <div
              key={p.title}
              className="glass-card p-6 rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-300 group cursor-default"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <p.icon className="w-6 h-6 text-white" />
              </div>
              <div className="inline-block px-2 py-0.5 rounded-md text-xs font-semibold text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-500/20 mb-2">
                {p.grades}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Academic Image Banner */}
        <div className="relative mb-16">
          <div className="glass-card p-4 rounded-3xl">
            <img
              src="https://buddhamissionschool.in/images/aca.png"
              alt="Academics at Buddha Mission School"
              className="w-full h-64 object-cover rounded-2xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80'
              }}
            />
            <div className="absolute inset-4 rounded-2xl bg-gradient-to-r from-orange-900/60 to-transparent flex items-center">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">CBSE Affiliated</h3>
                <p className="text-white/80 max-w-md text-sm">Our affiliation with CBSE, New Delhi ensures a nationally recognized education with the highest standards of learning.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Co-curricular */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">Co-Curricular Activities</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {activities.map(({ icon: Icon, label }) => (
              <div key={label} className="glass-card flex items-center gap-3 px-5 py-3 rounded-2xl hover:scale-105 transition-transform duration-300">
                <Icon className="w-5 h-5 text-orange-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
