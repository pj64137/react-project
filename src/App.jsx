import Header from './components/Header'

import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Automobile from "./pages/Automobile"
import Mobile from "./pages/Mobile"
import Static from "./pages/Static"
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />

        <Route path="/service/automobile" element={<Automobile />} />
        <Route path="/service/mobile" element={<Mobile />} />
        <Route path="/service/static" element={<Static />} />
      </Routes>
    </div>
  )
}

export default App