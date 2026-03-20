import { motion } from "motion/react";
import Button from "./Button";

export default function Card({image,text,tittle,onClick}) {
    return (

        <div 

        className="bg-zinc-300/80 w-full md:w-6/12 flex flex-col gap-6 p-6 rounded-sm items-center justify-center transform-gpu" >
        <div className="aspect-video w-full overflow-hidden rounded-lg bg-zinc-800">
            <img src={image} className="w-full h-full object-cover" alt="Preview"/>
        </div>
            <h1>{tittle}</h1>
            <p>{text}</p>
            <Button onClick={onClick} text="Mas Informacion"/>
        </div>
    );
}