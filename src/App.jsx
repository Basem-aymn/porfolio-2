import React, { useState } from 'react'
import Preloader from './Preloader'
import Header from './Header'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  const handlePreloaderComplete = () => {
    setLoading(false)
  }

  if (loading) {
    return <Preloader onComplete={handlePreloaderComplete} />
  }

  return (
    <div>
      <Header />
      <main style={{ paddingTop: '70px' }}>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
