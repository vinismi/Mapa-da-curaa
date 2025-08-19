"use client";

import { Button } from "@/components/ui/button";

export default function RelationshipsSession() {
  return (
    <div className="space-y-6 text-center">
      <p className="text-lg">
        Bem-vindo ao caminho Relacional. Aqui vamos explorar técnicas para cura emocional e a construção de relacionamentos mais saudáveis e conscientes.
      </p>
      <div className="p-4 border rounded-lg bg-background/50">
        <h3 className="font-headline text-xl mb-2">Exercício de Equilíbrio Emocional</h3>
        <p className="text-muted-foreground mb-4">
          Para começar, aqui está um exercício para equilibrar sua energia emocional. Após completá-lo, vamos para o próximo nível.
        </p>
        <Button disabled>Iniciar Exercício (Em Breve)</Button>
      </div>
    </div>
  );
}
