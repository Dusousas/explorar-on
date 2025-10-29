"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Main() {
  const prefersReduced = useReducedMotion();

  // link do WhatsApp configurado
  const phoneNumber = "5519998946958";
  const message = "Olá! Gostaria de saber mais informações sobre os destinos!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <section className="bgBanner1">
        <div className="maxW h-full flex flex-col justify-center items-center">
          <div>
            <motion.img
              src="/logo-explorar.png"
              alt="Explorar Viagens"
              className="w-[160px]"
              style={{ willChange: "opacity, transform" }}
              initial={{ opacity: 1, scale: 1 }}
              animate={
                prefersReduced
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: [1, 0.5, 1], // fade suave
                      scale: [1, 0.993, 1], // micro “pulse”
                    }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 2.0,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }
              }
            />
          </div>

          <h4 className="text-verdeP text-center tracking-wider text-2xl lg:text-3xl">
            #Vem explorar com a gente
          </h4>

          <h1 className="text-3xl text-center text-white uppercase mt-4 lg:text-6xl">
            25 anos guiando experiências pedagógicas e de ecoturismo.
          </h1>

          <div className="mt-12">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-aleo bg-azulP text-white py-4 uppercase px-4 rounded hover:bg-azulP/90 transition-all duration-300"
            >
              Conheça nossos destinos
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
