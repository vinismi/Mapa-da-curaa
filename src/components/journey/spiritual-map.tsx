"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, Wind, Sparkles, Bird, PersonStanding, HeartCrack, Minus, Plus } from "lucide-react";
import SelfLoveIcon from "../icons/self-love-icon";
import GratitudeIcon from "../icons/gratitude-icon";
import IntuitionIcon from "../icons/intuition-icon";
import ReleaseIcon from "../icons/release-icon";
import NatureIcon from "../icons/nature-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import React, { useState, useRef } from "react";
import { Button } from "../ui/button";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
  completedPaths: string[];
}

export const paths = [
  { name: "Saúde Espiritual", icon: HeartHandshake, description: "Meditações e práticas de cura energética.", top: "35%", left: "48%" },
  { name: "Prosperidade", icon: Coins, description: "Exercícios para desbloqueio de abundância.", top: "78%", left: "83%" },
  { name: "Relacionais", icon: Heart, description: "Técnicas para cura emocional e relacionamentos.", top: "50%", left: "30%" },
  { name: "Sabedoria Ancestral", icon: ScrollText, description: "Rituais e ensinamentos antigos.", top: "85%", left: "60%" },
  { name: 'Criatividade e Expressão', icon: Paintbrush, description: 'Desperte seu potencial criativo e expressivo.', top: "18%", left: "33%" },
  { name: 'Propósito de Vida', icon: LocateFixed, description: 'Encontre clareza e direção em sua jornada.', top: "65%", left: "22%" },
  { name: "Cura Interior", icon: HeartHandshake, description: "Cure feridas passadas e encontre a paz.", top: "50%", left: "70%" },
  { name: "Amor Próprio", icon: SelfLoveIcon, description: "A chave para a felicidade e autoaceitação.", top: "28%", left: "80%" },
  { name: "Paz Interior", icon: Wind, description: "Acalme a mente e encontre a serenidade.", top: "15%", left: "65%" },
  { name: "Manifestação", icon: Sparkles, description: "Aprenda a criar a realidade que deseja.", top: "8%", left: "50%" },
  { name: "Perdão", icon: HeartCrack, description: "Libere o peso do passado e siga em frente.", top: "20%", left: "15%" },
  { name: "Liberdade Emocional", icon: Bird, description: "Quebre correntes e viva com mais leveza.", top: "45%", left: "10%" },
  { name: "Gratidão", icon: GratitudeIcon, description: "Cultive a alegria e transforme sua perspectiva.", top: "88%", left: "40%" },
  { name: "Intuição", icon: IntuitionIcon, description: "Aprenda a ouvir sua sabedoria interior.", top: "32%", left: "60%" },
  { name: "Corpo Sagrado", icon: PersonStanding, description: "Honre seu corpo como um templo.", top: "58%", left: "45%" },
  { name: "Desapego", icon: ReleaseIcon, description: "Solte o que não serve mais e abra espaço para o novo.", top: "70%", left: "8%" },
  { name: "Conexão com a Natureza", icon: NatureIcon, description: "Reconecte-se com a cura e sabedoria da Terra.", top: "90%", left: "20%" }
];

export default function SpiritualMap({ userName, onSelectPath, completedPaths }: SpiritualMapProps) {
  const [scale, setScale] = useState(1);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 2));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.6));

  const getTooltipSide = (top: string, left: string): "top" | "bottom" | "left" | "right" => {
    const topPercent = parseInt(top);
    const leftPercent = parseInt(left);

    if (leftPercent < 33) return "right";
    if (leftPercent > 66) return "left";
    if (topPercent > 80) return "top";
    return "bottom";
  };
  
  const baseWidth = 1280; // The intrinsic width of the map for scaling
  const mapWidth = baseWidth * scale;
  const mapHeight = (baseWidth / (16/9)) * scale;

  return (
    <div className="w-full h-screen flex flex-col relative bg-transparent">
      <div className="pt-8 pb-4 px-4 text-center z-20">
        <h1 className="font-headline text-white/90 text-3xl md:text-6xl mb-2 animate-glow drop-shadow-2xl">
          O Mapa da Cura
        </h1>
        <p className="text-base md:text-xl max-w-3xl mx-auto text-primary/80 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Sua jornada cósmica começa, {userName}.
        </p>
      </div>

      <div ref={mapContainerRef} className="flex-grow w-full h-full overflow-auto cursor-grab active:cursor-grabbing flex items-center justify-center">
        <div
          className="relative transition-all duration-300 ease-in-out"
          style={{
            width: `${mapWidth}px`,
            height: `${mapHeight}px`,
            minWidth: '100%',
            minHeight: '100%',
            maxWidth: `${baseWidth * 2}px`, // Max zoom width
            maxHeight: `${(baseWidth/(16/9)) * 2}px`, // Max zoom height
          }}
        >
          <div
            className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl"
            style={{
              backgroundImage: "url('https://i.imgur.com/XPdvIuJ.jpeg')",
              backgroundSize: 'cover',
              backgroundPosition: 'top center'
            }}
          />

          <TooltipProvider delayDuration={100}>
            <div className="relative w-full h-full">
              {paths.map((path) => (
                <div key={path.name} className="absolute group group-hover:z-50" style={{ top: path.top, left: path.left, transform: 'translate(-50%, -50%)' }}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => onSelectPath(path.name as Path)}
                        className={cn(
                          "flex flex-col items-center gap-1",
                          "transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none"
                        )}
                      >
                        <div className={cn(
                          "p-2 bg-black/20 dark:bg-card/30 rounded-full shadow-lg border-2 border-primary/20 backdrop-blur-sm",
                          "group-hover:shadow-2xl group-hover:shadow-primary/40 group-hover:border-primary/50 animate-pulse-slow",
                          completedPaths.includes(path.name) && "border-amber-400 border-4 animate-none"
                        )}>
                          <path.icon className="w-8 h-8 md:w-10 md:h-10 text-white/90" />
                        </div>
                        <span className="font-headline text-white text-sm md:text-lg drop-shadow-lg">{path.name}</span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side={getTooltipSide(path.top, path.left)} className="border-2 border-primary/30 bg-background/90 z-50">
                      <p className="font-headline">{path.name}</p>
                      <p className="text-muted-foreground">{path.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>
       <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
            <Button onClick={handleZoomIn} size="icon" variant="outline" className="rounded-full bg-background/50">
                <Plus className="w-6 h-6" />
            </Button>
            <Button onClick={handleZoomOut} size="icon" variant="outline" className="rounded-full bg-background/50">
                <Minus className="w-6 h-6" />
            </Button>
        </div>
    </div>
  );
}
