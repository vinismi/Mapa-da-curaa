"use client";

import { Button } from "@/components/ui/button";

export default function WisdomSession() {
  return (
    <div className="space-y-6 text-center">
      <p className="text-lg">
        Bem-vindo ao caminho da Sabedoria Ancestral. Conecte-se com rituais e ensinamentos antigos que aprofundam a sua conexão espiritual e trazem clareza.
      </p>
      <div className="p-4 border rounded-lg bg-background/50">
        <h3 className="font-headline text-xl mb-2">Seu Primeiro Ritual</h3>
        <p className="text-muted-foreground mb-4">
          Vamos começar com um simples ritual de gratidão para honrar nossos ancestrais e abrir os caminhos para a sabedoria.
        </p>
        <Button disabled>Ver Ritual (Em Breve)</Button>
      </div>
    </div>
  );
}
