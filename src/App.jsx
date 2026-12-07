
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Facilities from './pages/Facilities'
import FacilityDetails from './pages/FacilityDetails'
import RequestService from './pages/RequestService'
import HelpContact from './pages/HelpContact'

function App() {
  return (
    <div className="min-h-screen bg-[#F5F0E5]">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/facilities/:id" element={<FacilityDetails />} />
        <Route path="/request-service" element={<RequestService />} />
        <Route path="/help" element={<HelpContact />} />
      </Routes>

      <Footer />

    </div>
  )
}

export default App
