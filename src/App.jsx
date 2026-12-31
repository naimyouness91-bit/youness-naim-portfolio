import { lazy, Suspense } from 'react'
import LanguageProvider from './context/LanguageProvider'
import ThemeProvider from './context/ThemeProvider'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'

const Skills = lazy(() => import('./sections/Skills'))
const Projects = lazy(() => import('./sections/Projects'))
const Experience = lazy(() => import('./sections/Experience'))
const Education = lazy(() => import('./sections/Education'))
const Contact = lazy(() => import('./sections/Contact'))

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <Navbar />
        <main className="pt-16">
          <Hero />
          <About />
          <Suspense fallback={null}>
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </Suspense>
          <Footer />
        </main>
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
