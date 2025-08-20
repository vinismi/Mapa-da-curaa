"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SessionContainerProps {
  title: string;
  onComplete: () => void;
  children: React.ReactNode;
}

export default function SessionContainer({ title, onComplete, children }: SessionContainerProps) {
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up p-0 sm:p-4">
      <div className={cn(
        "w-full max-w-2xl rounded-2xl border border-primary/20 bg-card/50 p-4 sm:p-8 shadow-2xl shadow-primary/20 backdrop-blur-lg",
        "relative overflow-hidden"
      )}>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50"></div>
        <div className="relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl text-center mb-6 text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary drop-shadow-lg">
            {title}
          </h2>
          
          <div className="space-y-6">
            {children}
          </div>
          
          <div className="mt-8 pt-6 border-t border-primary/20">
            <Button onClick={onComplete} className="w-full font-bold text-lg" size="lg">
              Continuar Jornada
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
