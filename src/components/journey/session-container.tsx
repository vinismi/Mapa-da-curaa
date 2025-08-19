"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface SessionContainerProps {
  title: string;
  onComplete: () => void;
  children: React.ReactNode;
}

export default function SessionContainer({ title, onComplete, children }: SessionContainerProps) {
  return (
    <div className="container mx-auto flex items-center justify-center animate-fade-in-up">
      <Card className="w-full max-w-2xl shadow-2xl shadow-primary/10">
        <CardHeader>
          <CardTitle className="font-headline text-3xl md:text-4xl text-center">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
        <CardFooter>
          <Button onClick={onComplete} className="w-full font-bold">
            Continuar Jornada
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
