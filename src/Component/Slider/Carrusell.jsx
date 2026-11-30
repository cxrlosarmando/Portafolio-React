import React from 'react';
import './Carrusell.css'
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiWordpress,
  SiBootstrap,
  SiMongodb,
} from 'react-icons/si';
import { TbBrandReactNative } from 'react-icons/tb';
import { FaAws } from 'react-icons/fa';

const technologies = [
  { name: 'HTML5', Icon: SiHtml5 },
  { name: 'CSS3', Icon: SiCss },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'React', Icon: SiReact },
  { name: 'React Native', Icon: TbBrandReactNative },
  { name: 'Tailwind', Icon: SiTailwindcss },
  { name: 'AWS', Icon: FaAws },
  { name: 'WordPress', Icon: SiWordpress },
  { name: 'Bootstrap', Icon: SiBootstrap },
  { name: 'MongoDB', Icon: SiMongodb },
];

export const Carrusell = () => {
  return (
    <div className="relative overflow-hidden w-full py-10">
      <div className="flex animate-scroll">
        {technologies.concat(technologies).map((tech, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-28 flex flex-col items-center gap-3 px-4"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-line text-paper/60 hover:text-copper hover:border-copper/60 transition-colors">
              <tech.Icon size={28} />
            </div>
            <h3 className="font-mono text-[11px] uppercase tracking-wide text-paper/50 text-center">{tech.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};
