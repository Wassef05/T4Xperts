import { LangProvider } from './i18n/translations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <LangProvider>
      <div className="font-inter text-text-main bg-bg-main min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}

export default App
