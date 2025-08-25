"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Sparkles, Diamond, ShieldOff, Eye, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Step = "intro" | "clarity" | "belief" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Qual você sente que é a maior barreira entre você e seus desejos?",
  options: [
    { value: "duvida", text: "Eu duvido que sou merecedor(a) ou capaz de alcançar.", icon: ShieldOff },
    { value: "impaciencia", text: "Eu fico ansioso(a) e tento controlar o 'como' e o 'quando'.", icon: Eye },
    { value: "claridade", text: "Eu não tenho 100% de certeza sobre o que eu realmente quero.", icon: Diamond },
  ],
};

export default function ManifestationSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");
  const [desire, setDesire] = useState("");

  const calculateResult = () => {
    switch (answer) {
      case "duvida":
        return {
          title: "O Alquimista da Autoconfiança",
          advice: "Sua tarefa é transformar dúvida em fé. A manifestação começa na crença de que você é digno(a) de receber. Seu ritual é o 'Espelho do Merecimento'. Todos os dias pela manhã, olhe-se no espelho, respire fundo e diga: 'Eu sou um imã para tudo o que é bom. Eu mereço e permito que meus desejos se realizem'. Sinta essa verdade. A repetição construirá novas pontes neurais de autovalorização.",
        };
      case "impaciencia":
        return {
          title: "O Mestre da Confiança Divina",
          advice: "Sua paixão é poderosa, mas pode se transformar em ansiedade, te fazendo duvidar do processo. Seu ritual é o da 'Entrega Cósmica'. Depois de focar no seu desejo, visualize-se colocando-o dentro de uma caixa de luz dourada. Entregue essa caixa ao universo, com a confiança de que ele está orquestrando os detalhes da melhor maneira. Diga: 'Eu confio no tempo divino. Eu solto e permito que a magia aconteça'.",
        };
      case "claridade":
        return {
          title: "O Lapidador de Desejos",
          advice: "A clareza é o primeiro passo para dar ao universo um alvo claro. Seu ritual é o da 'Carta para o Futuro'. Escreva uma carta para si mesmo(a) datada para daqui a um ano. Nela, descreva em detalhes como sua vida é, agora que seu desejo foi realizado. Como você se sente? O que você vê? Quem está com você? Sinta a emoção como se fosse real. Isso dará ao seu subconsciente e ao universo um mapa claro a seguir.",
        };
      default:
        return { title: "", advice: "" };
    }
  };

  const renderStep = () => {
    switch (step) {
      case "intro":
        return (
          <div className="space-y-6 text-center animate-fade-in-up">
            <div className="flex justify-center">
              <Sparkles className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Manifestação. Você é um co-criador da sua realidade. Vamos aprender a usar essa poderosa ferramenta com intenção e clareza.
            </p>
            <p className="text-muted-foreground">Para começar, vamos dar clareza ao seu desejo mais profundo.</p>
            <Button onClick={() => setStep("clarity")} size="lg">
              Iniciar Ritual de Clareza <ArrowRight className="ml-2" />
            </Button>
          </div>
        );
      
      case "clarity":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: O Cristal do Desejo</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>O universo responde à clareza. Vamos focar sua energia.</p>
                <Label htmlFor="desire-textarea">Se você pudesse manifestar UMA coisa em sua vida nos próximos meses, o que seria? Seja específico(a). Descreva o sentimento por trás do desejo.</Label>
                <Textarea 
                  id="desire-textarea"
                  placeholder="Ex: 'Manifestar um novo trabalho que me traga alegria e abundância financeira, onde eu me sinta criativo(a) e valorizado(a).'" 
                  value={desire}
                  onChange={(e) => setDesire(e.target.value)}
                  rows={4}
                  className="bg-background/50"
                />
              </CardContent>
            </Card>
            <Button onClick={() => setStep("belief")} className="w-full" disabled={!desire}>
              Desejo Focado, Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        )

      case "belief":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Identificando as Barreiras</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label className="font-semibold text-base text-center block">{quizQuestion.question}</Label>
                  <RadioGroup className="mt-4 space-y-2" onValueChange={setAnswer} value={answer}>
                    {quizQuestion.options.map((option) => (
                      <div key={option.value} className="flex items-start space-x-3 p-3 rounded-lg border border-transparent hover:bg-primary/10 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10">
                        <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                        <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-3 font-semibold"><option.icon className="w-5 h-5 text-primary/80" /> {option.text}</div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("results")} className="w-full" disabled={!answer}>
              Receber meu Ritual de Manifestação
            </Button>
          </div>
        );

      case "results":
        const result = calculateResult();
        return (
          <div className="space-y-6 text-center animate-fade-in-up">
            <h3 className="font-headline text-2xl text-primary">{result.title}</h3>
            <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Manifestação</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-foreground/80">{result.advice}</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("final")} className="w-full">
                Entendido, concluir <ArrowRight className="ml-2" />
            </Button>
          </div>
        );
        
      case "final":
        return (
            <div className="space-y-6 text-center animate-fade-in-up">
                <div className="flex justify-center">
                    <CheckCircle className="w-16 h-16 text-green-500 animate-pulse" />
                </div>
                <h3 className="font-headline text-2xl text-primary">Caminho da Manifestação Concluído!</h3>
                <p className="text-foreground/80">Você alinhou sua energia e deu um comando claro ao universo.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A manifestação é uma prática de alinhamento diário. Para te apoiar, preparei um material com 3 exercícios poderosos para manter sua vibração elevada. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1HG6Bypksz8JbC1WqrAQUarQ_AffLmoGZ/preview" className="w-full h-full" allow="autoplay"></iframe>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )

      default:
        return null;
    }
  };

  return <div>{renderStep()}</div>;
}
