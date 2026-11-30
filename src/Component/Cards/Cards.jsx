import React from 'react'
import { projects } from '../../data/projects'

export const Cards = () => {
    return (
        <section id="Proyectos" className="text-paper/80 bg-ink body-font border-t border-line">
            <div className="max-w-6xl px-6 py-24 mx-auto">
                <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-3 text-center md:text-left">
                    Proyectos
                </p>
                <h2 className="font-serif italic text-3xl sm:text-4xl text-paper mb-14 text-center md:text-left">
                    Algunas cosas que he construido
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <a
                            key={project.title}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block rounded-xl border border-line overflow-hidden bg-inkSoft hover:border-copper/60 transition-colors"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    alt={project.title}
                                    className="object-cover object-top h-full w-full grayscale-[40%] group-hover:grayscale-0 transition-all duration-300"
                                    src={project.image}
                                />
                            </div>
                            <div className="p-6">
                                <p className="font-mono text-[11px] uppercase tracking-widest2 text-copper mb-2">
                                    {project.tag}
                                </p>
                                <h3 className="text-lg font-semibold text-paper mb-2">{project.title}</h3>
                                <p className="text-sm leading-relaxed text-paper/60 mb-4">{project.description}</p>
                                <span className="inline-flex items-center text-sm font-medium text-paper group-hover:text-copper transition-colors">
                                    Ver más
                                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24">
                                        <path d="M5 12h14M12 5l7 7-7 7"></path>
                                    </svg>
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
