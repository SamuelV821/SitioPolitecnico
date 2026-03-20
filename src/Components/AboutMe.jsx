import { motion } from "motion/react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function AboutMe(){
    const forms = {
        hidden: {opacity:0,x:50},
        visible: {opacity:1,x:0}
    }
    const labels = {
        hidden: {opacity:0, y:10},
        visible: {opacity:1, y:0}
    }

    return(
        <motion.div

        variants={forms}
        initial={"hidden"}
        whileInView={"visible"}
        transition={{duration:0.3, when:"beforeChildren"}}
        viewport={{once:true, amount:0.8}}
                
        className="bg-zinc-300/80 md:w-[60vh] h-fit gap-10 pl-2 pr-2 rounded-sm">
            <div className="flex justify-center items-center border-b p-4 italic font-black text-2xl"><span>Nuestras Redes</span></div>
            <div className="flex flex-col justify-center items-baseline gap-10 p-6">
                
                <motion.div variants={labels} className="flex flex-row gap-3 justify-center items-center text-xl text-zinc-700 hover:text-[#0077b5] transition-colors">
                    <a href={"https://www.facebook.com/institutopolitecnicomodelo6035?locale=es_LA"} target="_blank" rel="noopener noreferrer" className="flex flex-row select-none gap-3 justify-center items-center"><FaFacebook/><span>Facebook</span></a>
                </motion.div>
                <motion.div variants={labels} className="flex flex-row gap-3 justify-center items-center text-xl text-zinc-700 hover:text-[#FE0462] transition-colors">
                    <a href={"https://www.instagram.com/politecnicovespucio/"} target="_blank" rel="noopener noreferrer" className="flex flex-row select-none gap-3 justify-center items-center"><FaInstagram/><span>Instagram</span></a>
                </motion.div>
                <motion.div variants={labels} className="flex flex-row gap-3 justify-center items-center text-xl text-zinc-700 hover:text-[#2CD46B] transition-colors">
                    <a href={"https://wa.me/+5493873508565"} target="_blank" rel="noopener noreferrer" className="flex flex-row select-none gap-3 justify-center items-center"><FaWhatsapp/><span>whatsapp</span></a>
                </motion.div>

                <div className='container mx-auto px-6 '>
                    <h2 className='flex justify-center items-center border-b p-4 italic font-black text-2xl'>Nuestra Ubicación</h2>
                    <div className='rounded-2xl overflow-hidden shadow-2xl border border-white/10 mt-10'>
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2801.242580508297!2d-63.855028499999996!3d-22.585615499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x940f09c79381d493%3A0xc807fdb7a388a2c2!2sInstituto%20Polit%C3%A9cnico%20Modelo%206035!5e1!3m2!1ses!2sar!4v1773955826057!5m2!1ses!2sar" // El link que copió
                        width="100%" 
                        height="200" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy">
                    </iframe>
                    
                    </div>
                </div>
                
            </div>
            
        </motion.div >
    );
}