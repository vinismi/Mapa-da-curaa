"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Volume2 } from "lucide-react";

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [name, setName] = useState("");

  const handleStartClick = () => {
    onStart(name || "Viajante");
  };

  return (
    <div className="container mx-auto flex h-full items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-lg text-center shadow-2xl shadow-primary/10">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Sparkles className="w-16 h-16 text-primary animate-glow"/>
          </div>
          <CardTitle className="font-headline text-4xl">Bem-vindo à sua Jornada Espiritual</CardTitle>
          <CardDescription className="pt-2 text-lg">
            Eu sou Luz, sua mentora e guia, e estou aqui para te ajudar a desbloquear seu poder interior.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>A jornada de cura começa agora, e o Mapa da Cura Espiritual vai te guiar em cada passo. Para começar, diga-me seu nome:</p>
          <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
            <Input 
              type="text" 
              placeholder="Seu nome" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStartClick()}
            />
          </div>
          <div className="flex items-center justify-center space-x-2 pt-4">
            <Button variant="outline" size="icon" disabled>
              <Volume2 className="h-4 w-4" />
            </Button>
            <p className="text-sm text-muted-foreground italic">
              "Vamos começar sua jornada espiritual. Respire fundo e sinta-se pronto para a transformação."
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full font-bold text-lg" size="lg" onClick={handleStartClick}>
            Escolha seu caminho com sabedoria
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
