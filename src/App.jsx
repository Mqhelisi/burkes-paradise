import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Reviews from './pages/Reviews'
import Rates from './pages/Rates'
import FAQ from './pages/FAQ'
import Gallery from './pages/Gallery'
import Directions from './pages/Directions'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      <main className="flex-1 pt-[64px]">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/about"      element={<About />} />
          <Route path="/reviews"    element={<Reviews />} />
          <Route path="/rates"      element={<Rates />} />
          <Route path="/faq"        element={<FAQ />} />
          <Route path="/gallery"    element={<Gallery />} />
          <Route path="/directions" element={<Directions />} />
          <Route path="/contact"    element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
