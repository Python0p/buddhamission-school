import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PrincipalMessage from './components/PrincipalMessage'
import About from './components/About'
import Stats from './components/Stats'
import Academics from './components/Academics'
import Campus from './components/Campus'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('bms-theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('bms-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('bms-theme', 'light')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      <main>
        <Hero />
        <PrincipalMessage />
        <About />
        <Stats />
        <Academics />
        <Campus />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
