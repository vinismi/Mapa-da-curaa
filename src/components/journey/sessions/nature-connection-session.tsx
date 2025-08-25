"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Clock, Home, Trees } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import NatureIcon from "@/components/icons/nature-icon";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Qual é o maior obstáculo que te impede de se conectar com a natureza regularmente?",
  options: [
    { value: "tempo", text: "Falta de tempo na minha rotina corrida.", icon: Clock },
    { value: "acesso", text: "Falta de acesso a espaços verdes próximos (moro na cidade).", icon: Home },
    { value: "habito", text: "Simplesmente não é um hábito; não sei por onde começar.", icon: Trees },
  ],
};

export default function NatureConnectionSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "tempo":
        return {
          title: "O Mestre dos Micro-Momentos",
          advice: "Sua agenda é cheia, mas a natureza não exige horas, apenas presença. Seu ritual é o 'Respiro da Janela'. Pelo menos uma vez ao dia, pare por 60 segundos em frente a uma janela. Observe o céu, uma nuvem, uma folha de árvore. Sinta o ar. A natureza está em toda parte, mesmo nos menores detalhes. Este micro-ritual quebra a ilusão da separação e te ancora na realidade natural, mesmo sem sair de casa.",
        };
      case "acesso":
        return {
          title: "O Jardineiro Urbano",
          advice: "Se você não pode ir à floresta, traga a floresta até você. A natureza é resiliente e pode florescer em qualquer lugar. Seu ritual é 'Adotar um Ser Verde'. Adquira uma planta para sua casa ou mesa de trabalho. Pode ser um simples cacto ou uma samambaia. Cuide dela diariamente. Toque suas folhas, observe seu crescimento. Essa planta será sua embaixadora pessoal da natureza, um ponto de conexão e vida no seu ambiente.",
        };
      case "habito":
        return {
          title: "O Explorador de Primeiros Passos",
          advice: "A jornada de mil milhas começa com um passo. O hábito se constrói com pequenas e consistentes ações. Seu ritual é o 'Desafio dos 5 Minutos'. Uma vez por dia, durante uma semana, saia de casa por 5 minutos com a única intenção de notar a natureza. Pode ser tocar o tronco de uma árvore, observar formigas, ouvir pássaros. Sem celular, sem pressa. Apenas 5 minutos de presença. Isso construirá a base neurológica para um novo e poderoso hábito.",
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
              <NatureIcon className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Conexão com a Natureza. Somos parte da Terra, e ao nos reconectarmos com ela, nos reconectamos com nossa própria essência.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual de aterramento para sentir o apoio e a força da Mãe Terra.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Aterramento <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: Enraizando sua Energia</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Fique de pé, com os pés descalços no chão, se possível. Se não, apenas visualize.</p>
                <p>Feche os olhos e respire fundo. Sinta seus pés firmemente plantados, apoiados pela terra abaixo de você.</p>
                <p>Imagine raízes crescendo da sola dos seus pés, descendo profundamente na terra. Elas atravessam o solo, as rochas, até alcançarem um núcleo de luz brilhante no centro do planeta.</p>
                <p>Sinta a energia da Terra - estável, forte, nutritiva - subindo por essas raízes e preenchendo todo o seu corpo. Sinta-se seguro(a), apoiado(a) e inabalável. Você é uma árvore humana, conectado(a) entre o céu e a terra.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me enraizado(a). Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Identificando a Desconexão</h3>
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
              Receber meu Ritual de Reconexão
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Reconexão</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Conexão Concluído!</h3>
                <p className="text-foreground/80">Você fortaleceu suas raízes e lembrou que a sabedoria da natureza habita em você.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A conexão com a Terra é uma prática diária. Para te apoiar, preparei um material com um guia sobre as fases da lua e como usar sua energia. Acesse abaixo:</p>
                         <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1LsSIBce5a9oJlgfisJmoZU5PM1IUuLz-/preview" className="w-full h-full" allow="autoplay"></iframe>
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
