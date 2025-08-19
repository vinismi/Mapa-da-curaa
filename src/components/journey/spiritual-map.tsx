"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, Wind, Sparkles, Bird, PersonStanding, HandHeart, HeartCrack } from "lucide-react";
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
  { name: "Saúde Espiritual", icon: HandHeart, description: "Meditações e práticas de cura energética.", top: "30%", left: "15%" },
  { name: "Prosperidade", icon: Coins, description: "Exercícios para desbloqueio de abundância.", top: "65%", left: "8%" },
  { name: "Relacionais", icon: Heart, description: "Técnicas para cura emocional e relacionamentos.", top: "50%", left: "22%" },
  { name: "Sabedoria Ancestral", icon: ScrollText, description: "Rituais e ensinamentos antigos.", top: "18%", left: "35%" },
  { name: 'Criatividade e Expressão', icon: Paintbrush, description: 'Desperte seu potencial criativo e expressivo.', top: "75%", left: "30%" },
  { name: 'Propósito de Vida', icon: LocateFixed, description: 'Encontre clareza e direção em sua jornada.', top: "45%", left: "40%" },
  { name: "Cura Interior", icon: HeartHandshake, description: "Cure feridas passadas e encontre a paz.", top: "60%", left: "50%" },
  { name: "Amor Próprio", icon: SelfLoveIcon, description: "A chave para a felicidade e autoaceitação.", top: "25%", left: "55%" },
  { name: "Paz Interior", icon: Wind, description: "Acalme a mente e encontre a serenidade.", top: "80%", left: "62%" },
  { name: "Manifestação", icon: Sparkles, description: "Aprenda a criar a realidade que deseja.", top: "15%", left: "70%" },
  { name: "Perdão", icon: HeartCrack, description: "Libere o peso do passado e siga em frente.", top: "55%", left: "75%" },
  { name: "Liberdade Emocional", icon: Bird, description: "Quebre correntes e viva com mais leveza.", top: "35%", left: "85%" },
  { name: "Gratidão", icon: GratitudeIcon, description: "Cultive a alegria e transforme sua perspectiva.", top: "70%", left: "88%" },
  { name: "Intuição", icon: IntuitionIcon, description: "Aprenda a ouvir sua sabedoria interior.", top: "50%", left: "95%" },
  { name: "Corpo Sagrado", icon: PersonStanding, description: "Honre seu corpo como um templo.", top: "20%", left: "98%" },
  { name: "Desapego", icon: ReleaseIcon, description: "Solte o que não serve mais e abra espaço para o novo.", top: "85%", left: "78%" },
  { name: "Conexão com a Natureza", icon: NatureIcon, description: "Reconecte-se com a cura e sabedoria da Terra.", top: "5%", left: "48%" }
];


export default function SpiritualMap({ userName, onSelectPath, completedPaths }: SpiritualMapProps) {
  const mapRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [startY, setStartY] = React.useState(0);
  const [scrollLeft, setScrollLeft] = React.useState(0);
  const [scrollTop, setScrollTop] = React.useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!mapRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - mapRef.current.offsetLeft);
    setStartY(e.pageY - mapRef.current.offsetTop);
    setScrollLeft(mapRef.current.scrollLeft);
    setScrollTop(mapRef.current.scrollTop);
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
    const y = e.pageY - mapRef.current.offsetTop;
    const walkX = (x - startX) * 2;
    const walkY = (y - startY) * 2;
    mapRef.current.scrollLeft = scrollLeft - walkX;
    mapRef.current.scrollTop = scrollTop - walkY;
  };
  
  return (
    <div className="w-screen h-screen overflow-hidden">
      <div className="absolute top-0 left-0 w-full z-20 p-4 md:p-8 flex flex-col items-center pointer-events-none">
        <h1 className="font-headline text-white text-4xl md:text-5xl mb-4 animate-glow">
          O Mapa da Cura, {userName}
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/80 text-center drop-shadow-lg">
          Sua jornada cósmica começa. Arraste o universo para explorar cada portal. Clique no caminho que sua intuição chamar.
        </p>
      </div>

      <TooltipProvider delayDuration={100}>
        <div 
          ref={mapRef}
          className="relative w-full h-full overflow-auto cursor-grab"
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
          <div className="absolute top-4 right-4 z-20">
            <BonusInventory unlockedCount={completedPaths.length} />
          </div>

          <div className="relative w-[180%] h-full">
            {paths.map((path) => (
              <div key={path.name} className="absolute" style={{ top: path.top, left: path.left }}>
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
                         "p-3 bg-black/20 dark:bg-card/30 rounded-full shadow-lg border-2 border-primary/20 backdrop-blur-sm",
                         "group-hover:shadow-2xl group-hover:shadow-primary/40 group-hover:border-primary/50 animate-pulse-slow",
                         completedPaths.includes(path.name) && "border-amber-400 border-4 animate-none"
                       )}>
                        <path.icon className="w-10 h-10 md:w-12 md:h-12 text-white/90" />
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
  );
}
