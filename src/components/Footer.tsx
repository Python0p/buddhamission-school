import { GraduationCap, Heart, Phone, Mail, MapPin } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Campus', href: '#campus' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 text-white overflow-hidden">
      {/* Top gradient border */}
      <div className="h-1 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-600" />

      {/* Orbs */}
      <div className="orb w-72 h-72 bg-orange-600 bottom-[-60px] right-[-60px] opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-lg leading-tight">Buddha Mission School</p>
                <p className="text-xs text-orange-400">Sasaram, Rohtas – Bihar</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              A CBSE affiliated, co-educational English medium school dedicated to nurturing holistic development, critical thinking, and moral values in every student.
            </p>
            <blockquote className="border-l-4 border-orange-500 pl-4">
              <p className="text-orange-300 italic text-sm">"True education unfolds and reveals what is already present in our children."</p>
            </blockquote>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span>Jagdeo Path, Nooranganj, Sasaram, Rohtas – 821115</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a href="tel:061842211 89" className="hover:text-orange-400 transition-colors">06184-221189</a>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a href="mailto:info@buddhamissionschool.in" className="hover:text-orange-400 transition-colors break-all">
                  info@buddhamissionschool.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Buddha Mission School, Sasaram. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500" /> for quality education
          </p>
        </div>
      </div>
    </footer>
  )
}
