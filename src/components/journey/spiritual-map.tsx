"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, Wind, Sparkles, HeartCrack, Bird, PersonStanding, HandHeart } from "lucide-react";
import SelfLoveIcon from "../icons/self-love-icon";
import GratitudeIcon from "../icons/gratitude-icon";
import IntuitionIcon from "../icons/intuition-icon";
import ReleaseIcon from "../icons/release-icon";
import NatureIcon from "../icons/nature-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import BonusInventory from "./bonus-inventory";
import React from "react";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
  completedPaths: string[];
}

export const paths = [
  { 
    name: "Saúde Espiritual", 
    icon: HandHeart,
    description: "Meditações e práticas de cura energética.",
    position: "left-[10%]"
  },
  { 
    name: "Prosperidade", 
    icon: Coins,
    description: "Exercícios para desbloqueio de abundância.",
    position: "left-[20%]"
  },
  { 
    name: "Relacionais", 
    icon: Heart,
    description: "Técnicas para cura emocional e relacionamentos.",
    position: "left-[30%]"
  },
  { 
    name: "Sabedoria Ancestral", 
    icon: ScrollText,
    description: "Rituais e ensinamentos antigos.",
    position: "left-[40%]"
  },
  {
    name: 'Criatividade e Expressão',
    icon: Paintbrush,
    description: 'Desperte seu potencial criativo e expressivo.',
    position: "left-[50%]"
  },
  {
    name: 'Propósito de Vida',
    icon: LocateFixed,
    description: 'Encontre clareza e direção em sua jornada.',
    position: "left-[60%]"
  },
  {
    name: "Cura Interior",
    icon: HeartHandshake,
    description: "Cure feridas passadas e encontre a paz.",
    position: "left-[70%]"
  },
  {
    name: "Amor Próprio",
    icon: SelfLoveIcon,
    description: "A chave para a felicidade e autoaceitação.",
    position: "left-[80%]"
  },
  {
    name: "Paz Interior",
    icon: Wind,
    description: "Acalme a mente e encontre a serenidade.",
    position: "left-[90%]"
  },
  {
    name: "Manifestação",
    icon: Sparkles,
    description: "Aprenda a criar a realidade que deseja.",
    position: "left-[100%]"
  },
  {
    name: "Perdão",
    icon: HeartCrack,
    description: "Libere o peso do passado e siga em frente.",
    position: "left-[110%]"
  },
  {
    name: "Liberdade Emocional",
    icon: Bird,
    description: "Quebre correntes e viva com mais leveza.",
    position: "left-[120%]"
  },
  {
    name: "Gratidão",
    icon: GratitudeIcon,
    description: "Cultive a alegria e transforme sua perspectiva.",
    position: "left-[130%]"
  },
  {
    name: "Intuição",
    icon: IntuitionIcon,
    description: "Aprenda a ouvir sua sabedoria interior.",
    position: "left-[140%]"
  },
  {
    name: "Corpo Sagrado",
    icon: PersonStanding,
    description: "Honre seu corpo como um templo.",
    position: "left-[150%]"
  },
  {
    name: "Desapego",
    icon: ReleaseIcon,
    description: "Solte o que não serve mais e abra espaço para o novo.",
    position: "left-[160%]"
  },
  {
    name: "Conexão com a Natureza",
    icon: NatureIcon,
    description: "Reconecte-se com a cura e sabedoria da Terra.",
    position: "left-[170%]"
  }
];


export default function SpiritualMap({ userName, onSelectPath, completedPaths }: SpiritualMapProps) {
  const mapRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [scrollLeft, setScrollLeft] = React.useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!mapRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - mapRef.current.offsetLeft);
    setScrollLeft(mapRef.current.scrollLeft);
    mapRef.current.style.cursor = 'grabbing';
  };

  const onMouseLeave = () => {
    if (!mapRef.current) return;
    setIsDragging(false);
    mapRef.current.style.cursor = 'grab';
  };

  const onMouseUp = () => {
    if (!mapRef.current) return;
    setIsDragging(false);
    mapRef.current.style.cursor = 'grab';
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !mapRef.current) return;
    e.preventDefault();
    const x = e.pageX - mapRef.current.offsetLeft;
    const walk = (x - startX) * 2; // O fator de multiplicação aumenta a velocidade do arrasto
    mapRef.current.scrollLeft = scrollLeft - walk;
  };
  
  return (
    <div className="container mx-auto text-center animate-fade-in-up flex flex-col items-center justify-center min-h-screen">
      <div className="w-full max-w-5xl p-4 md:p-8">
        <h1 className="font-headline text-4xl md:text-5xl mb-4 animate-glow">
          O Mapa da Cura, {userName}
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
          Sua jornada cósmica começa. Arraste o universo para explorar cada portal. Clique no caminho que sua intuição chamar e descubra os tesouros que aguardam.
        </p>
        
        <TooltipProvider delayDuration={100}>
          <div 
            ref={mapRef}
            className="relative w-full h-[60vh] max-w-5xl mx-auto rounded-2xl shadow-2xl shadow-primary/20 border-8 border-amber-800/30 overflow-x-auto overflow-y-hidden cursor-grab"
            style={{
              backgroundImage: "url('https://i.imgur.com/sgiUVGB.jpeg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
            onMouseDown={onMouseDown}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
          >
             {/* Bonus Inventory */}
            <div className="absolute top-4 right-4 z-20">
              <BonusInventory unlockedCount={completedPaths.length} />
            </div>

            <div className="relative w-[180%] h-full">
              {/* Caminhos */}
              {paths.map((path, index) => (
                <div key={path.name} className={cn("absolute top-1/2 -translate-y-1/2", path.position, index % 2 !== 0 && "top-[65%]")}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button 
                        onClick={() => onSelectPath(path.name as Path)}
                        className={cn(
                          "flex flex-col items-center gap-2 group",
                          "transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none"
                        )}
                      >
                         <div className={cn(
                           "p-3 bg-background/30 dark:bg-card/50 rounded-full shadow-lg border-2 border-primary/20 backdrop-blur-sm",
                           "group-hover:shadow-2xl group-hover:shadow-primary/40 group-hover:border-primary/50 animate-pulse-slow",
                           completedPaths.includes(path.name) && "border-amber-400 border-4"
                         )}>
                          <path.icon className="w-10 h-10 md:w-12 md:h-12 text-white group-hover:text-primary-foreground" />
                         </div>
                        <span className="font-headline text-white text-lg drop-shadow-lg">{path.name}</span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="border-2 border-primary/30 bg-background/90 text-lg">
                      <p className="font-headline">{path.name}</p>
                      <p className="text-sm text-muted-foreground">{path.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </div>
        </TooltipProvider>

      </div>
    </div>
  );
}
