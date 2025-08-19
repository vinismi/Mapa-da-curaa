"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, Wind, Sparkles, HandHelping, Bird, PersonStanding } from "lucide-react";
import LotusIcon from "../icons/lotus-icon";
import SelfLoveIcon from "../icons/self-love-icon";
import GratitudeIcon from "../icons/gratitude-icon";
import IntuitionIcon from "../icons/intuition-icon";
import ReleaseIcon from "../icons/release-icon";
import NatureIcon from "../icons/nature-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import BonusInventory from "./bonus-inventory";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
  completedPaths: string[];
}

export const paths = [
  { 
    name: "Saúde Espiritual", 
    icon: LotusIcon,
    description: "Meditações e práticas de cura energética.",
    position: "top-[15%] left-[20%]"
  },
  { 
    name: "Prosperidade", 
    icon: Coins,
    description: "Exercícios para desbloqueio de abundância.",
    position: "top-[25%] left-[80%]"
  },
  { 
    name: "Relacionais", 
    icon: Heart,
    description: "Técnicas para cura emocional e relacionamentos.",
    position: "top-[70%] left-[85%]"
  },
  { 
    name: "Sabedoria Ancestral", 
    icon: ScrollText,
    description: "Rituais e ensinamentos antigos.",
    position: "top-[85%] left-[60%]"
  },
  {
    name: 'Criatividade e Expressão',
    icon: Paintbrush,
    description: 'Desperte seu potencial criativo e expressivo.',
    position: "top-[80%] left-[25%]"
  },
  {
    name: 'Propósito de Vida',
    icon: LocateFixed,
    description: 'Encontre clareza e direção em sua jornada.',
    position: "top-[60%] left-[15%]"
  },
  {
    name: "Cura Interior",
    icon: HeartHandshake,
    description: "Cure feridas passadas e encontre a paz.",
    position: "top-[40%] left-[45%]"
  },
  {
    name: "Amor Próprio",
    icon: SelfLoveIcon,
    description: "A chave para a felicidade e autoaceitação.",
    position: "top-[10%] left-[65%]"
  },
  {
    name: "Paz Interior",
    icon: Wind,
    description: "Acalme a mente e encontre a serenidade.",
    position: "top-[30%] left-[30%]"
  },
  {
    name: "Manifestação",
    icon: Sparkles,
    description: "Aprenda a criar a realidade que deseja.",
    position: "top-[55%] left-[60%]"
  },
  {
    name: "Perdão",
    icon: HandHelping,
    description: "Libere o peso do passado e siga em frente.",
    position: "top-[75%] left-[45%]"
  },
  {
    name: "Liberdade Emocional",
    icon: Bird,
    description: "Quebre correntes e viva com mais leveza.",
    position: "top-[45%] left-[75%]"
  },
  {
    name: "Gratidão",
    icon: GratitudeIcon,
    description: "Cultive a alegria e transforme sua perspectiva.",
    position: "top-[90%] left-[40%]"
  },
  {
    name: "Intuição",
    icon: IntuitionIcon,
    description: "Aprenda a ouvir sua sabedoria interior.",
    position: "top-[15%] left-[50%]"
  },
  {
    name: "Corpo Sagrado",
    icon: PersonStanding,
    description: "Honre seu corpo como um templo.",
    position: "top-[60%] left-[40%]"
  },
  {
    name: "Desapego",
    icon: ReleaseIcon,
    description: "Solte o que não serve mais e abra espaço para o novo.",
    position: "top-[90%] left-[10%]"
  },
  {
    name: "Conexão com a Natureza",
    icon: NatureIcon,
    description: "Reconecte-se com a cura e sabedoria da Terra.",
    position: "top-[5%] left-[35%]"
  }
];

export default function SpiritualMap({ userName, onSelectPath, completedPaths }: SpiritualMapProps) {
  return (
    <div className="container mx-auto text-center animate-fade-in-up flex flex-col items-center justify-center min-h-screen">
      <div className="w-full max-w-5xl p-4 md:p-8">
        <h1 className="font-headline text-4xl md:text-5xl mb-4 animate-glow">
          O Mapa da Cura, {userName}
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
          Seu GPS para a alma. Cada ícone é um portal. Passe o mouse para sentir a energia e clique no caminho que sua intuição chamar. Tesouros estão escondidos, aguardando para serem descobertos.
        </p>
        
        <TooltipProvider delayDuration={100}>
          <div className="relative w-full h-[70vh] max-w-5xl mx-auto map-background rounded-2xl shadow-2xl shadow-primary/10 border-8 border-amber-800/30 overflow-hidden">
             {/* Bonus Inventory */}
            <div className="absolute top-4 right-4 z-10">
              <BonusInventory unlockedCount={completedPaths.length} />
            </div>
            
            {/* Elementos decorativos do mapa */}
            <div className="absolute top-8 left-8 text-amber-800/50 dark:text-amber-200/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L9 9l-7 2 7 2 2 7 2-7 7-2-7-2zM19 12l-2 2 2 2-2 2"/></svg>
            </div>
             <div className="absolute bottom-8 right-8 text-amber-800/50 dark:text-amber-200/30 -rotate-45">
              <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22v-5"/>
                <path d="M12 2l2.35 6.47L22 12l-7.65 3.53L12 22l-2.35-6.47L2 12l7.65-3.53Z"/>
                <path d="M18 6l-3-3-3 3"/>
                <path d="M6 18l3 3 3-3"/>
              </svg>
            </div>
            <div className="absolute bottom-12 left-12 text-amber-800/40 dark:text-amber-200/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l.79-.79"/></svg>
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
                      path.position,
                      completedPaths.includes(path.name) && "border-amber-400 border-4"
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
