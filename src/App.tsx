// import { useState } from 'react'

import './App.css'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Skills from './component/Skill'
import Projects from './component/Projects'
import Experience from './component/Experience'
import Footer from './component/Footer'
import Contact from './component/Contact'
import About from './component/About'

function App() {
  // const [count, setCount] = useState(0)

  return (
     <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}

export default App
