import React from 'react'
import { volunteering } from '../../data/volunteering'

export const Volunteering = () => {
    return (
        <section id="Voluntariado" className="w-full max-w-4xl mx-auto px-6 py-16 border-t border-line">
            <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-3 text-center md:text-left">
                Voluntariado
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-paper mb-10 text-center md:text-left">
                Aporte a la comunidad
            </h2>

            <div className="space-y-6">
                {volunteering.map((item) => (
                    <a
                        key={item.org}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col sm:flex-row gap-5 items-start rounded-xl border border-line p-6 hover:border-copper/60 transition-colors"
                    >
                        <img
                            src={item.logo}
                            alt={item.org}
                            className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                        />
                        <div>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                                <h3 className="text-lg font-semibold text-paper">{item.org}</h3>
                                <span className="font-mono text-xs uppercase tracking-wide text-copper">{item.role}</span>
                                <span className="font-mono text-xs text-paper/40">{item.period}</span>
                            </div>
                            <p className="text-sm leading-relaxed text-paper/60">{item.description}</p>
                            <span className="inline-flex items-center text-sm font-medium text-paper group-hover:text-copper transition-colors mt-3">
                                Ver sitio
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24">
                                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                                </svg>
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    )
}
