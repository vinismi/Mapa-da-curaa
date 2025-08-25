
"use client";

import type { Path } from "@/app/page";
import { Coins, Heart, ScrollText, Paintbrush, LocateFixed, HeartHandshake, Wind, Sparkles, Bird, PersonStanding, HeartCrack, Minus, Plus, Bot } from "lucide-react";
import SelfLoveIcon from "../icons/self-love-icon";
import GratitudeIcon from "../icons/gratitude-icon";
import IntuitionIcon from "../icons/intuition-icon";
import ReleaseIcon from "../icons/release-icon";
import NatureIcon from "../icons/nature-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import React, { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
  completedPaths: string[];
}

export const paths = [
  { name: "Saúde Espiritual", icon: HeartHandshake, description: "Meditações e práticas de cura energética.", top: "35%", left: "48%" },
  { name: "Terapeuta Virtual", icon: Bot, description: "Converse com seu guia sobre qualquer assunto.", top: "80%", left: "85%", isCentral: true },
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
  const [scale, setScale] = useState(0.7);
  const [isMounted, setIsMounted] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapContentRef = useRef<HTMLDivElement>(null);
  
  // Drag to pan functionality
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const scrollPos = useRef({ left: 0, top: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = mapContainerRef.current;
    if (!container) return;
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    isDragging.current = true;
    startPos.current = { x: e.clientX, y: e.clientY };
    scrollPos.current = { left: container.scrollLeft, top: container.scrollTop };
    container.style.cursor = 'grabbing';
    container.style.userSelect = 'none';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const container = mapContainerRef.current;
    if (!container) return;
    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;
    container.scrollLeft = scrollPos.current.left - dx;
    container.scrollTop = scrollPos.current.top - dy;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    const container = mapContainerRef.current;
    if (container) {
        container.style.cursor = 'grab';
        container.style.userSelect = 'auto';
    }
  };
  
  const handleZoom = (direction: 'in' | 'out') => {
    setScale(prevScale => {
        const newScale = direction === 'in' ? Math.min(prevScale * 1.2, 1.5) : Math.max(prevScale / 1.2, 0.5);
        return newScale;
    });
  };

  // Center map on initial load and handle hydration
  useEffect(() => {
    setIsMounted(true);
    const container = mapContainerRef.current;
    const content = mapContentRef.current;
    if (container && content) {
        const containerWidth = container.offsetWidth;
        const contentWidth = content.offsetWidth;
        
        const containerHeight = container.offsetHeight;
        const contentHeight = content.offsetHeight;
        
        container.scrollLeft = (contentWidth - containerWidth) / 2;
        container.scrollTop = (contentHeight - containerHeight) / 2;
    }
  }, []);

  const getTooltipSide = (top: string, left: string): "top" | "bottom" | "left" | "right" => {
    const topPercent = parseInt(top);
    const leftPercent = parseInt(left);

    if (leftPercent < 33) return "right";
    if (leftPercent > 66) return "left";
    if (topPercent > 80) return "top";
    return "bottom";
  };
  
  return (
    <div className="w-full h-screen flex flex-col overflow-hidden relative">
      <div className="text-center bg-gradient-to-b from-black/50 via-black/20 to-transparent backdrop-blur-sm z-20 py-3">
        <h1 className="font-headline text-white/90 text-4xl md:text-5xl mb-1 animate-fade-in-up drop-shadow-2xl">
          O Mapa da Cura
        </h1>
        <p className="text-base md:text-lg max-w-3xl mx-auto text-primary/80 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Sua jornada cósmica começa, {userName}.
        </p>
      </div>

      <div 
        ref={mapContainerRef} 
        className="flex-1 w-full overflow-auto cursor-grab"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          ref={mapContentRef}
          className="relative transition-transform duration-300 ease-in-out"
          style={{
            width: '150vw', 
            height: '150vh',
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
        {isMounted && (
          <>
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                backgroundImage: "url('https://i.imgur.com/XPdvIuJ.jpeg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center center'
                }}
            />

            <TooltipProvider delayDuration={100}>
                <div className="relative w-full h-full">
                {paths.map((path) => (
                    <div 
                        key={path.name} 
                        className="absolute group" 
                        style={{ 
                            top: path.top, 
                            left: path.left,
                            transform: `translate(-50%, -50%) scale(${1 / scale})`,
                            transformOrigin: 'center center',
                            transition: 'transform 0.3s ease-in-out',
                        }}
                    >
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
                            "group-hover:shadow-2xl group-hover:shadow-primary/40 group-hover:border-primary/50",
                            (path as any).isCentral ? "animate-pulse-slow" : "",
                            completedPaths.includes(path.name) && "border-amber-400 border-4 animate-none"
                            )}>
                            <path.icon className={cn(
                                "text-white/90",
                                (path as any).isCentral ? "w-10 h-10 md:w-16 md:h-16" : "w-7 h-7 md:w-10 md:h-10" 
                                )} />
                            </div>
                            <span className={cn(
                                "font-headline text-white drop-shadow-lg",
                                (path as any).isCentral ? "text-base md:text-2xl" : "text-xs md:text-lg"
                            )}>{path.name}</span>
                        </button>
                        </TooltipTrigger>
                        <TooltipContent side={getTooltipSide(path.top, path.left)} className="border-2 border-primary/30 bg-background/90 z-50 text-xs md:text-sm">
                        <p className="font-headline">{path.name}</p>
                        <p className="text-muted-foreground">{path.description}</p>
                        </TooltipContent>
                    </Tooltip>
                    </div>
                ))}
                </div>
            </TooltipProvider>
            </>
          )}
        </div>
      </div>
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
          <Button onClick={() => handleZoom('in')} size="icon" variant="outline" className="rounded-full bg-background/50">
              <Plus className="w-6 h-6" />
          </Button>
          <Button onClick={() => handleZoom('out')} size="icon" variant="outline" className="rounded-full bg-background/50">
              <Minus className="w-6 h-6" />
          </Button>
      </div>
    </div>
  );
}
