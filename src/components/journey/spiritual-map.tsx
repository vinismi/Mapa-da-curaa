"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, KeyRound, Wind, Sparkles, HandHelping, Bird } from "lucide-react";
import LotusIcon from "../icons/lotus-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
}

const paths = [
  { 
    name: "Saúde Espiritual", 
    icon: LotusIcon,
    description: "Meditações e práticas de cura energética.",
    position: "top-[15%] left-[50%]"
  },
  { 
    name: "Prosperidade", 
    icon: Coins,
    description: "Exercícios para desbloqueio de abundância.",
    position: "top-[28%] left-[75%]"
  },
  { 
    name: "Relacionais", 
    icon: Heart,
    description: "Técnicas para cura emocional e relacionamentos.",
    position: "top-[50%] left-[85%]"
  },
  { 
    name: "Sabedoria Ancestral", 
    icon: ScrollText,
    description: "Rituais e ensinamentos antigos.",
    position: "top-[72%] left-[75%]"
  },
  {
    name: 'Criatividade e Expressão',
    icon: Paintbrush,
    description: 'Desperte seu potencial criativo e expressivo.',
    position: "top-[85%] left-[50%]"
  },
  {
    name: 'Propósito de Vida',
    icon: LocateFixed,
    description: 'Encontre clareza e direção em sua jornada.',
    position: "top-[72%] left-[25%]"
  },
  {
    name: "Cura Interior",
    icon: HeartHandshake,
    description: "Cure feridas passadas e encontre a paz.",
    position: "top-[50%] left-[15%]"
  },
  {
    name: "Amor Próprio",
    icon: KeyRound,
    description: "A chave para a felicidade e autoaceitação.",
    position: "top-[28%] left-[25%]"
  },
  {
    name: "Paz Interior",
    icon: Wind,
    description: "Acalme a mente e encontre a serenidade.",
    position: "top-[35%] left-[50%]"
  },
  {
    name: "Manifestação",
    icon: Sparkles,
    description: "Aprenda a criar a realidade que deseja.",
    position: "top-[50%] left-[38%]"
  },
  {
    name: "Perdão",
    icon: HandHelping,
    description: "Libere o peso do passado e siga em frente.",
    position: "top-[65%] left-[62%]"
  },
  {
    name: "Liberdade Emocional",
    icon: Bird,
    description: "Quebre correntes e viva com mais leveza.",
    position: "top-[50%] left-[62%]"
  }
];

export default function SpiritualMap({ userName, onSelectPath }: SpiritualMapProps) {
  return (
    <div className="container mx-auto text-center animate-fade-in-up flex flex-col items-center justify-center h-full">
      <div className="w-full max-w-4xl p-4 md:p-8">
        <h1 className="font-headline text-4xl md:text-5xl mb-4 animate-glow">
          O Mapa da Cura, {userName}
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
          Sua jornada se desdobra diante de você. Cada ícone representa um caminho sagrado, uma oportunidade de crescimento. Passe o mouse para saber mais e clique no caminho que sua intuição chamar.
        </p>
        
        <TooltipProvider delayDuration={100}>
          <div className="relative w-full aspect-square max-w-2xl mx-auto map-background rounded-full shadow-2xl shadow-primary/10 border-8 border-amber-800/20">
            {/* Elementos decorativos do mapa */}
            <div className="absolute top-8 left-8 text-amber-800/50 dark:text-amber-200/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L9 9l-7 2 7 2 2 7 2-7 7-2-7-2zM19 12l-2 2 2 2-2 2"/></svg>
            </div>
             <div className="absolute bottom-8 right-8 text-amber-800/50 dark:text-amber-200/30 -rotate-45">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 13.03a2.5 2.5 0 1 0-3.53-3.53"/><path d="M12 16.5V22"/><path d="m7.5 12-5-5L6 3.5"/><path d="M20.5 6 18 3.5 15.5 6"/><path d="M12 2v4.5"/><path d="m4.22 14.22 1.42 1.42"/><path d="M18.36 18.36 17 17"/><path d="M12 7.5a4.5 4.5 0 0 0-4.5 4.5"/></svg>
            </div>

            {/* Caminhos */}
            {paths.map((path) => (
              <Tooltip key={path.name}>
                <TooltipTrigger asChild>
                  <button 
                    onClick={() => onSelectPath(path.name as Path)}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 p-3 bg-background/50 dark:bg-card/70 rounded-full shadow-lg border-2 border-primary/20",
                      "transition-all duration-300 ease-in-out transform hover:scale-125 hover:shadow-2xl hover:shadow-primary/40 hover:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/50 animate-pulse-slow",
                      path.position
                    )}
                  >
                    <path.icon className="w-10 h-10 md:w-12 md:h-12 text-primary" />
                    <span className="sr-only">{path.name}</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="border-2 border-primary/30 bg-background/90 text-lg">
                  <p className="font-headline">{path.name}</p>
                  <p className="text-sm text-muted-foreground">{path.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>

      </div>
    </div>
  );
}
