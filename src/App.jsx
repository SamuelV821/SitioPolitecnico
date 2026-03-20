import { BrowserRouter,Route,Routes } from "react-router-dom"
import Landing from './pages/Landing'
import Mantenimiento from './pages/Mantenimiento'
import Datos from './pages/Datos'
import Cad from './pages/Cad'
import Soldadura from './pages/Soldadura'


export default function App() {

  return (
    <div className="bg-zinc-100 text-zinc-900 min-h-screen">
      
      <BrowserRouter>
      
      <Routes>
        <Route path="/" element ={<Landing/>}/>
        <Route path="/Mantenimiento" element ={<Mantenimiento/>}/>
        <Route path="/DatScient" element ={<Datos/>}/>
        <Route path="/Cad" element ={<Cad/>}/>
        <Route path="/Soldadura" element ={<Soldadura/>}/>
      </Routes>
      
      </BrowserRouter>
      
    </div>
  )


}