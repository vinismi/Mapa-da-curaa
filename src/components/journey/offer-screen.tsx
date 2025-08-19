"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift } from "lucide-react";

interface OfferScreenProps {
  userName: string;
  onPurchase: () => void;
}

export default function OfferScreen({ userName, onPurchase }: OfferScreenProps) {
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-lg text-center shadow-2xl shadow-accent/20">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Gift className="w-16 h-16 text-accent animate-pulse" />
          </div>
          <CardTitle className="font-headline text-3xl md:text-4xl">
            Parabéns, {userName}!
          </CardTitle>
          <CardDescription>
            Você completou sua jornada espiritual inicial.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <p className="text-lg">
                Agora, para continuar sua transformação completa, o <strong>Mapa da Cura Espiritual</strong> está disponível por um valor especial!
            </p>
            <div className="p-6 bg-primary/10 rounded-lg">
                <p className="text-5xl font-bold text-primary">R$39,99</p>
                <p className="text-muted-foreground">Pagamento único</p>
            </div>
            <p className="text-muted-foreground">
                E como bônus, você leva todos os outros conteúdos que desbloqueou, junto com descontos exclusivos para o próximo nível da jornada.
            </p>
        </CardContent>
        <CardFooter>
          <Button size="lg" onClick={onPurchase} className="w-full font-bold text-lg bg-accent text-accent-foreground hover:bg-accent/90">
            Garantir minha transformação espiritual!
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
