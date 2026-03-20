import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CarruselEgresados() {
  const egresados = [
    { carrera: "Mantenimiento Industrial", promo: "2024", foto: "/pibe1.jpg" },
    { carrera: "Análisis de Datos e IA", promo: "2025", foto: "/piba2.jpg" },
    { carrera: "Mantenimiento Industrial", promo: "2024", foto: "/pibe3.jpg" },
    { carrera: "Análisis de Datos e IA", promo: "2024", foto: "/piba4.jpg" },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % egresados.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [egresados.length]);

  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-zinc-800 tracking-tight border-b pb-4">Nuestros Graduados</h2>
        
        <div className="relative flex justify-center items-center h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
            >
              {[0, 1, 2].map((offset) => {
                const itemIndex = (index + offset) % egresados.length;
                const person = egresados[itemIndex];
                
                return (
                  <div 
                    key={itemIndex}
                    className={`bg-white p-4 rounded-xl shadow-md border border-zinc-200 aspect-square
                    ${offset > 0 ? 'hidden md:flex' : 'flex'} flex-col items-center justify-center transition-all hover:shadow-lg`}
                  >
                    {/* Foto Cuadrada con bordes suaves */}
                    <div className="w-40 h-40 mb-4 overflow-hidden rounded-lg border border-zinc-100">
                        <img src={person.foto} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                    </div>

                    <p className="text-blue-700 font-black text-[10px] uppercase tracking-[0.2em] mb-1">
                        {person.carrera}
                    </p>
                    <p className="text-zinc-400 font-mono text-xs uppercase">
                        Clase {person.promo}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Minimalistas */}
        <div className="flex justify-center gap-3 mt-10">
          {egresados.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1 transition-all duration-500 rounded-full ${index === i ? 'bg-blue-600 w-8' : 'bg-zinc-300 w-4'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}