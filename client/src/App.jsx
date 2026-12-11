import Header from './components/Header'
import Hero from './components/Hero'
import CbcOverview from './components/CbcOverview'
import GradeLevels from './components/GradeLevels'
import Admissions from './components/Admissions'
import Fees from './components/Fees'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CbcOverview />
        <GradeLevels />
        <Admissions />
        <Fees />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
