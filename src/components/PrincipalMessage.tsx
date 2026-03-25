import { Quote } from 'lucide-react'

const notices = [
  'Admission Open for Session 2025–26 · Classes Nursery to XII',
  'Annual Sports Day – March 15, 2025 · All students must participate',
  'Results of Class X & XII Board Exams available at school office',
  'Parent–Teacher Meeting scheduled for last Saturday of every month',
  'School remains closed on all National Holidays & Gazetted Holidays',
]

export default function PrincipalMessage() {
  return (
    <section className="bg-white dark:bg-gray-950 py-16 border-b border-gray-100 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Notice Board */}
          <div className="lg:col-span-1">
            <div className="bg-orange-600 text-white rounded-t-xl px-5 py-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <h3 className="font-bold text-sm tracking-wide uppercase">Notice Board</h3>
            </div>
            <div className="border border-orange-200 dark:border-orange-800/50 rounded-b-xl overflow-hidden">
              <div className="divide-y divide-orange-100 dark:divide-orange-800/30">
                {notices.map((notice, i) => (
                  <div
                    key={i}
                    className="px-5 py-3 flex gap-3 items-start hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors group cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{notice}</p>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 bg-gray-50 dark:bg-white/5 border-t border-orange-100 dark:border-orange-800/30">
                <a href="#contact" className="text-xs text-orange-600 dark:text-orange-400 font-medium hover:underline">
                  View all notices →
                </a>
              </div>
            </div>
          </div>

          {/* Principal's Message */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="inline-block text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider bg-orange-100 dark:bg-orange-500/20 px-3 py-1 rounded-full">
                From the Principal's Desk
              </span>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src="https://buddhamissionschool.in/images/princi.JPG"
                    alt="Principal"
                    className="w-28 h-32 md:w-36 md:h-44 object-cover rounded-xl shadow-lg"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement
                      el.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80'
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
                    Principal
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <Quote className="w-8 h-8 text-orange-200 dark:text-orange-800 mb-2" />
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base mb-4 italic">
                  "True education unfolds and reveals what is already present in our children. At Buddha Mission School, we believe every child carries within them the seeds of greatness — our role is to nurture, guide, and help those seeds flourish into their full potential."
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  Our school stands committed to providing quality education that builds not just academic excellence, but strong character, critical thinking, and sound moral judgment. We are proud to serve the Sasaram community and the families who trust us with their children's future.
                </p>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Principal</p>
                  <p className="text-sm text-orange-600 dark:text-orange-400">Buddha Mission School, Sasaram</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
