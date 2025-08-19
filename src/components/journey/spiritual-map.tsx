"use client";

import type { Path } from "@/app/page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Heart, ScrollText } from "lucide-react";
import LotusIcon from "../icons/lotus-icon";

interface SpiritualMapProps {
  userName: string;
  onSelectPath: (path: Path) => void;
}

const paths = [
  { 
    name: "Saúde Espiritual", 
    icon: LotusIcon,
    description: "Meditações e práticas de cura energética."
  },
  { 
    name: "Prosperidade", 
    icon: Coins,
    description: "Exercícios para desbloqueio de abundância."
  },
  { 
    name: "Relacionais", 
    icon: Heart,
    description: "Técnicas para cura emocional e relacionamentos."
  },
  { 
    name: "Sabedoria Ancestral", 
    icon: ScrollText,
    description: "Rituais e ensinamentos antigos."
  },
];

export default function SpiritualMap({ userName, onSelectPath }: SpiritualMapProps) {
  return (
    <div className="container mx-auto text-center animate-fade-in-up">
      <h1 className="font-headline text-4xl md:text-5xl mb-4">
        Olá, {userName}!
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
        Agora que você entrou no Mapa da Cura, é hora de escolher qual caminho deseja explorar. A cada escolha, você vai desbloquear práticas, conteúdos e sabedoria espiritual que vão transformar sua jornada.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {paths.map((path, index) => (
          <Card 
            key={path.name}
            onClick={() => onSelectPath(path.name as Path)}
            className="cursor-pointer text-center group transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 flex flex-col"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="flex-grow">
              <div className="flex justify-center mb-4">
                <path.icon className="w-16 h-16 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <CardTitle className="font-headline text-2xl">{path.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{path.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
