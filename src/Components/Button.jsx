import { motion } from "motion/react";

export default function Button({text,onClick}){


    return(
            <motion.button 
                        
            transition={{
                type:"spring",
                stiffness: 600,
                damping: 30
            }}

            whileHover={{backgroundColor: "#3b82f6"}}

            whileTap={{ 
                scale: 0.9,
                backgroundColor: "#1d4ed8",
                rotate: "0.5deg" 
            }}


            className="
            bg-zinc-400
            text-zinc-900
            font-bold
            w-full
            pl-6 pr-6 p-3
            rounded-2xl "
            onClick={onClick}>{text}</motion.button>
    );

}