import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '../components/Navbar.jsx'
import { Home } from '../pages/Home.jsx'
import { Favoritos } from '../pages/Favoritos.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-200">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
