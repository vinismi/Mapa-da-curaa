"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Volume2, ArrowRight } from "lucide-react";

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [name, setName] = useState("");

  const handleStartClick = () => {
    onStart(name || "Viajante");
  };

  return (
    <div className="container mx-auto flex flex-col items-center justify-center p-4 text-center animate-fade-in-up">
      <div className="flex justify-center mb-6">
        <Sparkles className="w-20 h-20 text-primary animate-glow" />
      </div>

      <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
        Sua Jornada Começa Agora
      </h1>

      <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
        Eu sou <span className="font-semibold text-primary">Luz</span>, sua mentora espiritual. Respire fundo. O universo te trouxe até aqui por uma razão. Juntos, vamos navegar pelo Mapa da Cura e despertar o poder que já existe dentro de você.
      </p>

      <div className="w-full max-w-sm mx-auto mt-8 space-y-4">
        <div className="space-y-2">
            <label htmlFor="name-input" className="text-sm font-medium text-foreground">Para começar, diga-me como devo te chamar:</label>
            <Input 
              id="name-input"
              type="text" 
              placeholder="Seu nome ou apelido..." 
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStartClick()}
              className="text-center text-lg"
            />
        </div>
        <Button className="w-full font-bold text-lg" size="lg" onClick={handleStartClick}>
            Iniciar minha Jornada
            <ArrowRight className="ml-2"/>
        </Button>
      </div>

      <div className="mt-12 p-4 border-t border-dashed w-full max-w-2xl">
        <div className="flex items-center justify-center space-x-3">
          <Button variant="outline" size="icon" className="rounded-full" disabled>
            <Volume2 className="h-5 w-5" />
          </Button>
          <blockquote className="text-base italic text-muted-foreground">
            "Este é o primeiro passo para a sua transformação. Confie no caminho. Confie em si mesmo(a)."
          </blockquote>
        </div>
      </div>
    </div>
  );
}
