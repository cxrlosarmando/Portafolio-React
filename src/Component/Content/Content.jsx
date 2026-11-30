import React from 'react';

export const Content = () => {
    return (
        <>
            <section id="Inicio" className="w-full max-w-5xl mx-auto px-6 pt-40 pb-20">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12">
                    <div className="flex-1 text-center md:text-left">
                        <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-4">
                            Full Stack Developer — Chile
                        </p>
                        <h1 className="font-serif italic text-5xl sm:text-6xl md:text-7xl text-paper leading-[1.05] mb-6">
                            Carlos Romero
                        </h1>
                        <p className="text-lg sm:text-xl text-paper/70 max-w-xl mx-auto md:mx-0 mb-8">
                            Construyo productos digitales sólidos, de punta a punta, para empresas y startups que necesitan moverse rápido sin romper nada.
                        </p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            <a
                                href="#Proyectos"
                                className="inline-flex items-center rounded-full bg-copper text-ink font-semibold py-3 px-7 hover:bg-copperSoft transition-colors"
                            >
                                Ver proyectos
                            </a>
                            <a
                                href="#Contacto"
                                className="inline-flex items-center rounded-full border border-line text-paper font-semibold py-3 px-7 hover:border-copper hover:text-copper transition-colors"
                            >
                                Conversemos
                            </a>
                        </div>
                    </div>
                    <div className="flex-shrink-0">
                        <img
                            src="/Carlos-Romero-Foto.jpg"
                            alt="Carlos Romero"
                            className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full object-cover border-2 border-copper/60"
                        />
                    </div>
                </div>
            </section>

            <section id="SobreMi" className="w-full max-w-4xl mx-auto px-6 py-16 border-t border-line">
                <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-4 text-center md:text-left">
                    Sobre mí
                </p>
                <div className="grid md:grid-cols-5 gap-10">
                    <div className="md:col-span-3 space-y-5 text-paper/80 text-base sm:text-lg leading-relaxed">
                        <p>
                            Soy desarrollador Full Stack Senior, venezolano radicado en Chile. Trabajo en el stack MERN, React Native, TypeScript y NestJS, y llevo mis propios productos hasta producción apoyándome en Next.js, GCP, Terraform y Docker.
                        </p>
                        <p>
                            Además del trabajo freelance, soy fundador y operador de <span className="text-paper font-medium">RetiroChile.com</span>, una startup de logística que retira productos en tiendas de Santiago y los entrega a los couriers que eligen mis clientes en regiones. Ese ir y venir entre construir software y operar un negocio real es lo que le da forma a cómo diseño producto: pensando primero en qué problema resuelve y después en cómo se ve.
                        </p>
                        <p>
                            Hoy ayudo a empresas y startups a convertir ideas en productos usables — desde el primer prototipo hasta la infraestructura que los mantiene corriendo.
                        </p>
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-3">
                        {[
                            'React / React Native',
                            'TypeScript · Node.js',
                            'NestJS · Next.js',
                            'GCP · Terraform · Docker',
                        ].map((item) => (
                            <div
                                key={item}
                                className="font-mono text-xs uppercase tracking-wide text-paper/60 border border-line rounded-lg px-4 py-3"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
