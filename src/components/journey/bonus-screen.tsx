"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, BookUp, ShieldCheck, Waves } from "lucide-react";
import GiftIcon from "../icons/gift-icon";

interface BonusScreenProps {
  onContinue: () => void;
}

const bonuses = [
    {
        icon: Waves,
        title: "Áudio de Meditação Guiada",
        description: "Uma meditação poderosa para alinhamento energético e clareza mental. Ouça para equilibrar seus chakras e elevar sua vibração.",
        content: "O áudio estará disponível em breve. Por enquanto, respire fundo três vezes, focando na sua energia."
    },
    {
        icon: ShieldCheck,
        title: "Ritual de Proteção Ancestral",
        description: "Aprenda a proteger sua energia contra influências negativas com a sabedoria dos seus antepassados.",
        content: "Para iniciar seu ritual, acenda uma vela branca em um local seguro e visualize uma luz dourada envolvendo todo o seu corpo, criando um escudo impenetrável."
    },
    {
        icon: BookUp,
        title: "O Livro dos Salmos Ocultos",
        description: "Receba acesso a orações e salmos raros, canalizados para manifestar prosperidade e abrir caminhos.",
        content: "Salmo 23 (versão para prosperidade): 'Luz é meu pastor, e a abundância não me faltará. Em campos de oportunidades me faz repousar, guia-me às águas tranquilas da riqueza. Restaura minha fé na prosperidade, guia-me pelas veredas da fortuna, por amor do seu nome.'"
    }
]

export default function BonusScreen({ onContinue }: BonusScreenProps) {
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-2xl text-center shadow-2xl shadow-accent/20">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <GiftIcon className="w-20 h-20 text-accent animate-pulse" />
          </div>
          <CardTitle className="font-headline text-3xl md:text-4xl">
            Seus Bônus Exclusivos
          </CardTitle>
          <CardDescription className="text-lg">
            Como um presente para o início da sua jornada, desbloqueamos ferramentas poderosas para você.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-left">
            <Accordion type="single" collapsible className="w-full">
                {bonuses.map((bonus, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-lg font-semibold">
                            <div className="flex items-center gap-3">
                                <bonus.icon className="w-6 h-6 text-primary" />
                                {bonus.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 bg-muted/30 rounded-md">
                            <p className="font-semibold text-muted-foreground mb-2">{bonus.description}</p>
                            <p>{bonus.content}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
        <CardFooter>
          <Button size="lg" onClick={onContinue} className="w-full font-bold text-lg">
            Continuar para minha sessão
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
