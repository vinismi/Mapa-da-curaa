"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Paintbrush, Mic, PenSquare, Drama, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Quando uma nova ideia surge, qual é sua primeira reação?",
  options: [
    { value: "analisar", text: "Eu analiso, estruturo e planejo como torná-la real.", icon: PenSquare },
    { value: "sentir", text: "Eu sinto a emoção e a expresso de forma visceral e espontânea.", icon: Mic },
    { value: "visualizar", text: "Eu visualizo o resultado final, a beleza e o impacto que ela terá.", icon: Drama },
  ],
};

export default function CreativitySession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "analisar":
        return {
          title: "O Arquétipo do Inventor",
          advice: "Sua criatividade é metódica e engenhosa. Você não apenas tem ideias, você constrói pontes para que elas se tornem realidade. O perigo é a 'paralisia por análise'. Seu ritual é o 'Protótipo Imperfeito'. Pegue uma ideia e crie a versão mais simples e rápida dela em 30 minutos. Um esboço, um parágrafo, um modelo de argila. O objetivo não é a perfeição, mas dar o primeiro passo tangível e quebrar a inércia do planejamento.",
        };
      case "sentir":
        return {
          title: "O Arquétipo do Canal",
          advice: "Você é um canal para a emoção pura. Sua criatividade flui como uma tempestade: poderosa, imprevisível e autêntica. O desafio é não se perder na intensidade. Seu ritual é o 'Aterramento Criativo'. Antes de começar a criar, coloque os pés descalços na terra (ou visualize isso) e respire fundo, sentindo a energia da terra te ancorando. Isso te dará uma base sólida para que sua tempestade criativa possa nutrir o solo em vez de apenas passar.",
        };
      case "visualizar":
        return {
          title: "O Arquétipo do Visionário",
          advice: "Você enxerga mundos antes que eles existam. Sua criatividade está em sua capacidade de inspirar com visões grandiosas e estéticas. O desafio é não ficar apenas no campo dos sonhos. Seu ritual é a 'Primeira Pincelada'. Escolha uma visão e defina a menor ação concreta para iniciá-la. Comprar o domínio do site. Escolher a paleta de cores. Escrever a primeira frase. Aterre sua visão com uma ação, por menor que seja, e veja a mágica acontecer.",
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
              <Paintbrush className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Criatividade e Expressão. Criar não é sobre ser um artista, é sobre dar voz à sua alma e cor ao mundo.
            </p>
            <p className="text-muted-foreground">Vamos descobrir qual é o seu principal canal de expressão criativa.</p>
            <Button onClick={() => setStep("quiz")} size="lg">
              Começar a Desbloquear <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">O Despertar da Centelha</h3>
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
              Revelar meu Arquétipo Criativo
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Expressão</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Criatividade Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo importante para liberar sua voz autêntica.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para aprofundar ainda mais, preparei um material com 5 exercícios diários para manter seu canal criativo aberto. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1hUOj4nshqx8uCYcoOBg36Uktpljaa2pe/preview" className="w-full h-full" allow="autoplay"></iframe>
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
