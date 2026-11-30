import React from 'react'
import { FaLinkedin, FaGithub, FaFigma } from 'react-icons/fa';

export const SocialButtons = () => {
    return (
        <div id="Contacto" className="w-full max-w-4xl mx-auto px-6 py-16 border-t border-line text-center">
            <p className="font-mono text-xs uppercase tracking-widest2 text-copper mb-3">
                Contacto
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-paper mb-10">
                ¿Conversamos sobre tu proyecto?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
                <a
                    href="https://www.linkedin.com/in/carlos-romero-025364238/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-line text-paper font-semibold py-3 px-6 hover:border-copper hover:text-copper transition-colors"
                >
                    <FaLinkedin className="mr-2" size={20} />
                    LinkedIn
                </a>

                <a
                    href="https://github.com/cxrlosarmando"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-line text-paper font-semibold py-3 px-6 hover:border-copper hover:text-copper transition-colors"
                >
                    <FaGithub className="mr-2" size={20} />
                    GitHub
                </a>

                <a
                    href="https://www.figma.com/design/Agbtt9dJ9M35lZyGCVZDjW/Portafolio-Carlos-Romero-UX%2FUI-Designer?m=auto&t=931rPLnOxJUIp4Rn-6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-line text-paper font-semibold py-3 px-6 hover:border-copper hover:text-copper transition-colors"
                >
                    <FaFigma className="mr-2" size={20} />
                    Figma
                </a>
            </div>
        </div>
    )
}
