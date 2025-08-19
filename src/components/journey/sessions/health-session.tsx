"use client";

import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";

export default function HealthSession() {
  return (
    <div className="space-y-6 text-center">
      <p className="text-lg">
        Bem-vindo ao caminho da Saúde Espiritual. Aqui, vamos explorar como curar o corpo espiritual e a mente através da meditação e rituais de limpeza energética.
      </p>
      <div className="p-4 border rounded-lg bg-background/50">
        <h3 className="font-headline text-xl mb-2">Meditação Guiada</h3>
        <p className="text-muted-foreground mb-4">
          Esta meditação de 5 minutos irá conduzi-lo a limpar a energia negativa e restaurar o seu equilíbrio espiritual. Encontre um lugar calmo e pressione o play.
        </p>
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="icon" disabled>
                <Volume2 className="h-5 w-5" />
            </Button>
            <span className="text-sm text-muted-foreground italic">(Áudio indisponível na pré-visualização)</span>
        </div>
      </div>
    </div>
  );
}
