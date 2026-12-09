import Header from './components/Header.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import Hero from './components/Hero.jsx'
import TrustedBy from './components/TrustedBy.jsx'
import Stats from './components/Stats.jsx'
import Services from './components/Services.jsx'
import Steps from './components/Steps.jsx'
import Faq from './components/Faq.jsx'
import CtaBanner from './components/CtaBanner.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <div className="site">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Stats />
        <Services />
        <Steps />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
