import NavBar from '../Components/NavBar'
import Card from '../Components/Card'
import MailForm from '../Components/MailForm'
import AboutMe from '../Components/AboutMe'
import { motion } from "motion/react";
import { useNavigate } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import Carrusel from '../Components/Carrusel';

export default function Landing() {

    const navigate = useNavigate();
    const currentYear = new Date().getFullYear();

  return (
    <div className="bg-zinc-100 text-zinc-900 min-h-screen">
      
      <NavBar botones={[{id:"Home",text:"Inicio"},{id:"Programs",text:"Carreras"},{id:"Curses",text:"Cursos"},{id:"About",text:"Sobre Nosotros"},{id:"Contact",text:"Contacto"}]}/>
      
      <section id='Home'>
        <div className='h-[90vh]'>
          <img src="./fotoIPM.jpg" alt="Preview" className="w-full h-full object-cover"/>
        </div>
      </section>

      <section className='min-h-screen flex flex-col mt-3' id='Programs'>
        <motion.div
                initial={{opacity:0, y:10}}
        whileInView={{opacity:1, y:0, transition:{duration:1}}}
        viewport={{ once: true, amount: 0.2 }}
        >
          <div
          
          className='pt-10'>
            <h1 className='text-3xl font-bold text-center text-zinc-900'>Oferta Académica</h1>
            <p className='text-center text-zinc-700'>
              En nuestra oferta académica adaptada a la industria moderna, nos enfocamos en la formación técnica de alto nivel para el sector industrial.
            </p>
          </div>        
          <div className='flex flex-col md:flex-row gap-10 p-6 items-center justify-center'>
            <Card
            onClick={()=>navigate('MantenimientoIndustrial')}
            image='./manInd.jpg' 
            tittle='Tecnicatura en Mantenimiento Industrial' 
            text='Programa 1'/>
            <Card
            onClick={()=>navigate('DatScient')}
            image='./DatScient.jpg' 
            tittle='Analisis de datos e Inteligencia Artificial' 
            text='Programa 2'/>
          </div>
        </motion.div>       
      </section>

      <section className='min-h-screen' id='Curses'>
          <motion.div
                  initial={{opacity:0, y:10}}
        whileInView={{opacity:1, y:0, transition:{duration:1}}}
        viewport={{ once: true, amount: 0.2 }}
          >
            <div
            
            className='pt-10'>
              <h1 className='text-3xl font-bold text-center text-zinc-900'>Cursos Ofrecidos</h1>
              <p className='text-center text-zinc-700'>
                En nuestros cursos, nos enfocamos en la formación técnica de alto nivel para el sector industrial.
              </p>
            </div>
            <div className='flex flex-col md:flex-row gap-10 p-6 items-center justify-center'>
              <Card
              onClick={()=>navigate('Soldadura')}
              image='./Soldadura.jpg'
              tittle='Curso de soldadura' 
              text='Curso 1'/>
              <Card
              onClick={()=>navigate('Cad')}
              image='./Cad.jpg' 
              tittle='Curso de AutoCad' 
              text='Curso 2'/>
            </div>
          </motion.div>
      </section>

      <section className='min-h-screen' id='About'>

        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{once:true}}
          transition={{ duration: 0.6 }}
          className="md:w-1/2"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <img 
              src="./fotoIPM2.jpg" 
              alt="Politécnico Mosconi" 
              className="relative rounded-2xl border border-zinc-200 shadow-xl transition duration-500"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{once:true}}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 pt-6"
        >
          <h2 className="text-blue-700 font-mono text-sm tracking-widest uppercase mb-4">
            Legado y Futuro
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-zinc-900">
            Instituto Politécnico Modelo <span className="text-blue-700/60">N° 6035</span>
          </h3>
          
          <p className="text-zinc-600 text-lg mb-8 leading-relaxed">
            Enraizados en la historia de Campamento Vespucio, nos consolidamos como la pieza angular de la formación técnica en el Departamento San Martín. No solo enseñamos; transformamos la realidad socioproductiva de la región mediante una oferta académica adaptada a la industria moderna.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-zinc-200 shadow-sm hover:shadow-md hover:border-blue-400 transition-all">
              <div className="bg-blue-100 p-2 rounded-lg">
                <span className="text-blue-700 font-bold">01</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-800">Mantenimiento Industrial</h4>
                <p className="text-sm text-zinc-500">Respuesta estratégica a la demanda de las industrias extractivas regionales.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-zinc-200 shadow-sm hover:shadow-md hover:border-cyan-400 transition-all">
              <div className="bg-cyan-100 p-2 rounded-lg">
                <span className="text-cyan-700 font-bold">02</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-800">Análisis de Datos e IA</h4>
                <p className="text-sm text-zinc-500">Vanguardia tecnológica para la toma de decisiones basada en datos.</p>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 italic border-l-4 border-blue-700 pl-4 py-1 bg-blue-50/50">
            "Consolidando la resiliencia comunitaria desde el corazón del Departamento San Martín."
          </p>
        </motion.div>

        </div>

        <div>
          <Carrusel />
        </div>

      </section>
      
      <section className='min-h-screen' id='Contact'>
        <div className='flex flex-col md:flex-row p-6 gap-10 justify-center items-center'>
          <MailForm/>
          <AboutMe/>
        </div>
      </section>

      <section id='Footer'>
        <footer className="bg-zinc-900 text-zinc-300 pt-16 pb-8 border-t border-zinc-800">
              <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                
                {/* Columna 1: Identidad */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <img src="/LogoIPM.png" alt="Logo" className="w-12 h-12 bg-white rounded-full p-1" />
                    <span className="text-white font-bold text-xl tracking-tight">IPM N° 6035</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Instituto Politécnico Modelo "Gral. Mosconi". 
                    Excelencia en formación técnica y tecnológica en el corazón de Campamento Vespucio.
                  </p>
                  <div className="flex gap-4 mt-2">
                    <a href="#" className="hover:text-blue-500 transition-colors"><FaFacebook size={20} /></a>
                    <a href="#" className="hover:text-pink-500 transition-colors"><FaInstagram size={20} /></a>
                    <a href="#" className="hover:text-green-500 transition-colors"><FaWhatsapp size={20} /></a>
                  </div>
                </div>

                {/* Columna 2: Enlaces Rápidos */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold uppercase text-sm tracking-widest">Institucional</h4>
                  <nav className="flex flex-col gap-2 text-sm">
                    <a href="#Home" className="hover:text-blue-400 transition-colors w-fit">Inicio</a>
                    <a href="#Programs" className="hover:text-blue-400 transition-colors w-fit">Oferta Académica</a>
                    <a href="#About" className="hover:text-blue-400 transition-colors w-fit">Sobre Nosotros</a>
                    <a href="#Contact" className="hover:text-blue-400 transition-colors w-fit">Contacto</a>
                  </nav>
                </div>

                {/* Columna 3: Contacto Directo */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold uppercase text-sm tracking-widest">Contacto</h4>
                  <div className="flex flex-col gap-3 text-sm text-zinc-400">
                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-blue-500" />
                      <span>Campamento Vespucio, Salta, Argentina</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-blue-500" />
                      <span>contacto@ipm6035.edu.ar</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Barra Inferior Legal */}
              <div className="container mx-auto px-6 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 uppercase tracking-widest">
                <p>© {currentYear} Instituto Politécnico Modelo N° 6035. Todos los derechos reservados.</p>
                <p>Desarrollado en Tartagal</p>
              </div>
        </footer>
      </section>
    </div>
  )


}