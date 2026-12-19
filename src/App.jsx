
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Consulta from './pages/Consulta'
import Navbar from './components/Navbar'
import Footer from './components/footer' 
import Lectura from './pages/Lectura'
import Historial from './pages/Historial'
import Contacto from './pages/Contacto'
import NoEncontrado from './pages/NoEncontrado' 

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/consulta" element={<Consulta />} />
        <Route path="/lectura" element={<Lectura />} /> 
        <Route path="/historial" element={<Historial />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NoEncontrado />} /> 
      </Routes>
            <Footer /> 
    </>
  ) 
} 

export default App 