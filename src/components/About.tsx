import { Eye, Target, Heart, CheckCircle } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider bg-orange-100 dark:bg-orange-500/20 px-3 py-1 rounded-full mb-3">
            About Our School
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            A Legacy of Quality Education
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
            Buddha Mission School, Sasaram is a CBSE affiliated, English medium co-educational institution dedicated to shaping the future of every child through holistic education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* School Image */}
          <div className="relative">
            <img
              src="https://buddhamissionschool.in/images/sch.JPG"
              alt="Buddha Mission School Building"
              className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80'
              }}
            />
            {/* Stats overlay */}
            <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
              {[
                { value: '1200+', label: 'Students' },
                { value: 'CBSE', label: 'Affiliated' },
                { value: 'I–XII', label: 'Classes' },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm rounded-xl p-3 text-center shadow">
                  <p className="font-black text-orange-600 text-lg leading-none">{value}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-base">
              Established in Sasaram, Rohtas district of Bihar, Buddha Mission School has been a pillar of quality education in the region. Affiliated with <strong className="text-gray-900 dark:text-white">CBSE, New Delhi</strong> and following NCERT curriculum from Class VI onwards, the school provides a nationally recognized standard of education.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-base">
              Our approach combines academic rigor with moral values, practical learning, and character development — preparing students not just for board examinations, but for life.
            </p>

            {/* Vision / Mission / Values */}
            <div className="space-y-4 mb-8">
              {[
                { icon: Eye, color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', title: 'Vision', desc: 'Promoting quality education awareness throughout the community within seven years.' },
                { icon: Target, color: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400', title: 'Mission', desc: 'Enhance critical thinking and sound judgment among students in upper primary and secondary classes.' },
                { icon: Heart, color: 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400', title: 'Values', desc: 'Holistic education combining theory and practice, fostering moral values alongside academic excellence.' },
              ].map(({ icon: Icon, color, title, desc }) => (
                <div key={title} className="flex gap-4 p-4 bg-white dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-white/10">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5">{title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Key points */}
            <div className="grid grid-cols-2 gap-2">
              {[
                'NCERT Curriculum (Class VI+)',
                'English Medium Instruction',
                'Co-educational Institution',
                'Moral Values Education',
                'Critical Thinking Focus',
                'Community-centered Learning',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <CheckCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
