"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, RotateCcw } from "lucide-react";

interface ConfirmationScreenProps {
  onRestart: () => void;
}

export default function ConfirmationScreen({ onRestart }: ConfirmationScreenProps) {
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-lg text-center shadow-2xl shadow-primary/10">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
          <CardTitle className="font-headline text-3xl">Compra Confirmada!</CardTitle>
          <CardDescription>
            Você agora é parte da nossa Jornada do Despertar Espiritual!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Enviaremos o conteúdo completo e o link para você acessar diretamente o Mapa da Cura e todos os bônus no seu e-mail.
          </p>
        </CardContent>
        <CardFooter>
            <Button onClick={onRestart} className="w-full" variant="ghost">
                <RotateCcw className="mr-2 h-4 w-4" />
                Começar Novamente
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
