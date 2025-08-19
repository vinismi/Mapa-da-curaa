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
        content: "O áudio para esta meditação ainda está sendo canalizado. Por enquanto, encontre um lugar tranquilo, feche os olhos e respire profundamente por três minutos. Concentre-se no ar que entra e sai, limpando sua mente e seu corpo. Visualize uma luz branca preenchendo você a cada inspiração e liberando toda a tensão a cada expiração."
    },
    {
        icon: ShieldCheck,
        title: "Ritual de Proteção Ancestral",
        description: "Aprenda a proteger sua energia contra influências negativas com a sabedoria dos seus antepassados.",
        content: "Para iniciar seu ritual de proteção, encontre um local calmo. Acenda uma vela branca (ou visualize uma chama brilhante). Feche os olhos e imagine raízes crescendo de seus pés para o centro da Terra, ancorando você. Em seguida, visualize uma esfera de luz dourada ao seu redor, como um escudo impenetrável. Afirme em voz alta: 'Estou protegido e seguro. Somente o amor e a luz podem entrar neste espaço.'."
    },
    {
        icon: BookUp,
        title: "O Livro dos Salmos Ocultos",
        description: "Receba acesso a orações e salmos raros, canalizados para manifestar prosperidade e abrir caminhos.",
        content: "Salmo 23 (Versão para Prosperidade): 'A Luz é minha pastora, e a abundância me encontrará. Em campos de oportunidade me faz repousar, guia-me às águas tranquilas da riqueza. Restaura minha fé na prosperidade, guia-me pelas veredas da fortuna, por amor do Teu nome. Minha taça transborda de bênçãos e a prosperidade me seguirá todos os dias da minha vida.'"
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
            Sua Jornada foi Recompensada!
          </CardTitle>
          <CardDescription className="text-lg">
            Como um presente pela sua dedicação, desbloqueamos ferramentas poderosas para você.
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
            Voltar ao Mapa
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
