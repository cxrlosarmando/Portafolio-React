import React from 'react'

export const Footer = () => {
    return (
        <footer className="text-paper/60 body-font border-t border-line">
            <div className="max-w-6xl px-6 py-10 mx-auto flex items-center justify-between sm:flex-row flex-col gap-3 text-center sm:text-left">
                <span className="font-serif italic text-lg text-paper">
                    Gracias por llegar hasta acá ❤️
                </span>
                <p className="text-sm text-paper/50">
                    © 2026 Carlos Romero —
                    <a href="https://www.linkedin.com/in/carlos-romero-025364238/" className="text-copper ml-1" target="_blank" rel="noopener noreferrer">
                        @cxrlosarmando
                    </a>
                </p>
            </div>
        </footer>
    )
}
