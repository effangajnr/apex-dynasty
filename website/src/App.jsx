import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar        from './components/Navbar.jsx'
import Footer        from './components/Footer.jsx'
import Home          from './pages/Home.jsx'
import About         from './pages/About.jsx'
// import Admissions    from './pages/Admissions.jsx'
import Academics     from './pages/Academics.jsx'
// import Gallery       from './pages/Gallery.jsx'
// import Announcements from './pages/Announcements.jsx'
// import Contact       from './pages/Contact.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"              element={<Home />}          />
          <Route path="/about"         element={<About />}         />
          {/* <Route path="/admissions"    element={<Admissions />}    /> */}
          <Route path="/academics"     element={<Academics />}     />
          {/* <Route path="/gallery"       element={<Gallery />}       />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/contact"       element={<Contact />}       /> */}
        </Routes>
      </main>
      <Footer />
    </>
  )
}