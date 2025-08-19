"use client";

import type { Path } from "@/app/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpenCheck } from "lucide-react";
import Image from "next/image";

interface EbookScreenProps {
  path: Path | null;
  onComplete: () => void;
}

const ebookDetails = {
    "Prosperidade": {
        title: "Ritual de Prosperidade",
        description: "Um guia prático para manifestar abundância em sua vida.",
        imageHint: "gold coins"
    },
    "Saúde Espiritual": {
        title: "Cura Energética",
        description: "Aprenda a limpar e proteger sua energia espiritual.",
        imageHint: "meditation nature"
    },
    "Relacionais": {
        title: "Conexões de Alma",
        description: "Técnicas para nutrir relacionamentos saudáveis.",
        imageHint: "love heart"
    },
    "Sabedoria Ancestral": {
        title: "Rituais Antigos",
        description: "Conecte-se com a sabedoria de seus antepassados.",
        imageHint: "ancient scroll"
    }
}

export default function EbookScreen({ path, onComplete }: EbookScreenProps) {
  const details = path ? ebookDetails[path] : ebookDetails["Prosperidade"];
  
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-lg text-center shadow-2xl shadow-primary/10">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <BookOpenCheck className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Ebook Exclusivo Desbloqueado!</CardTitle>
          <CardDescription>
            Parabéns por completar a jornada de {path || 'descoberta'}!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="aspect-w-3 aspect-h-4 bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                <Image src="https://placehold.co/300x400.png" alt={`Capa do Ebook: ${details.title}`} width={300} height={400} data-ai-hint={details.imageHint} />
            </div>
            <h3 className="font-headline text-2xl">{details.title}</h3>
            <p className="text-muted-foreground">{details.description}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={onComplete} className="w-full font-bold">
            Ver Oferta Especial
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
