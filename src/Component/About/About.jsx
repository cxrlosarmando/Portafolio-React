import React, { useState } from 'react'

export const About = () => {
    const [open, setOpen] = useState(false)

    const links = [
        { href: '#Inicio', label: 'Inicio' },
        { href: '#SobreMi', label: 'Sobre mí' },
        { href: '#Proyectos', label: 'Proyectos' },
        { href: '#Voluntariado', label: 'Voluntariado' },
        { href: '#Juego', label: 'Juego' },
        { href: '#Contacto', label: 'Contacto' },
    ]

    return (
        <nav className="bg-ink/90 backdrop-blur-sm fixed top-0 left-0 w-full z-50 border-b border-line">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex h-20 items-center justify-between">
                    <a href="#Inicio" className="font-serif italic text-2xl text-paper tracking-wide">
                        Carlos Romero
                    </a>

                    <div className="hidden sm:flex items-center space-x-8">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="font-mono text-xs uppercase tracking-widest2 text-paper/60 hover:text-copper transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        className="sm:hidden inline-flex items-center justify-center rounded-md p-2 text-paper/70 hover:text-copper focus:outline-none"
                        aria-controls="mobile-menu"
                        aria-expanded={open}
                    >
                        <span className="sr-only">Abrir menú</span>
                        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                            {open ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            )}
                        </svg>
                    </button>
                </div>

                {open && (
                    <div id="mobile-menu" className="sm:hidden pb-6 flex flex-col space-y-4">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="font-mono text-xs uppercase tracking-widest2 text-paper/70 hover:text-copper transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    )
}
