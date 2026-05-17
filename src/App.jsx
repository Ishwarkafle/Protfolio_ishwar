import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="page-body">
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </div>
      </main>
    </>
  )
}
