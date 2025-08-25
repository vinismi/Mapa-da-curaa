"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Gift, CalendarDays, Speech, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import SelfLoveIcon from "@/components/icons/self-love-icon";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Se você tivesse que se dar um presente hoje, o que te faria sentir mais amado(a)?",
  options: [
    { value: "palavras", text: "Escrever uma carta para mim, reconhecendo minhas qualidades e conquistas.", icon: Speech },
    { value: "tempo", text: "Reservar um tempo de qualidade só para mim, fazendo algo que eu amo, sem culpa.", icon: CalendarDays },
    { value: "presente", text: "Me dar um presente físico que eu desejo há tempos ou uma experiência especial.", icon: Gift },
  ],
};

export default function SelfLoveSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "palavras":
        return {
          title: "Sua Linguagem de Amor é: Palavras de Afirmação",
          advice: "Você se nutre através do reconhecimento e da validação. Sua alma floresce quando ouve (ou lê) o quão incrível você é. O desafio é não depender dos outros para isso. Seu ritual é o 'Pote de Autoelogio'. Pegue um pote e pequenos pedaços de papel. Todos os dias, escreva um pequeno elogio a si mesmo(a) - 'Eu fui resiliente hoje', 'Meu cabelo está lindo', 'Eu tive uma ótima ideia'. Quando se sentir para baixo, abra o pote e leia essas verdades.",
        };
      case "tempo":
        return {
          title: "Sua Linguagem de Amor é: Tempo de Qualidade",
          advice: "Para você, amor é sinônimo de presença. Você se sente amado(a) quando se dedica tempo e atenção plena. O desafio é não se sentir egoísta ao priorizar esse tempo. Seu ritual é o 'Encontro Sagrado Semanal'. Marque na sua agenda, como um compromisso inadiável, um encontro de uma hora com você mesmo(a). Pode ser para ler, caminhar na natureza, ouvir um álbum inteiro, ou simplesmente não fazer nada. É o seu tempo, sagrado e inegociável.",
        };
      case "presente":
        return {
          title: "Sua Linguagem de Amor é: Presentes",
          advice: "Você se sente amado(a) através de gestos tangíveis e experiências que te encantam. Não há nada de materialista nisso; é sobre se sentir cuidado(a) e merecedor(a) do melhor. Seu ritual é a 'Celebração das Pequenas Vitórias'. A cada pequena meta que você atingir (terminar uma tarefa chata, fazer um exercício), se dê um pequeno presente. Pode ser um chocolate especial, uma flor para sua mesa, 5 minutos ouvindo sua música favorita. Associe conquista com recompensa e celebre seu progresso.",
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
              <SelfLoveIcon className="w-20 h-20 text-primary animate-pulse" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) à jornada mais importante de todas. Amor-próprio não é vaidade, é a base sobre a qual todos os outros amores se constroem.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual de reconhecimento, para que você possa se ver com novos olhos.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual do Espelho <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: O Espelho da Alma</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Vá até um espelho. Se não for possível, apenas feche os olhos e visualize seu próprio reflexo.</p>
                <p>Respire fundo e olhe em seus próprios olhos. Realmente se veja. Veja a pessoa que sobreviveu a todos os seus piores dias.</p>
                <p>Escolha uma característica sua que você aprecie. Pode ser seu sorriso, a cor dos seus olhos, sua resiliência, sua gentileza. Foque nela.</p>
                <p>Agora, coloque a mão em seu coração e diga em voz alta: "Eu te vejo. Eu te aceito. Eu te amo exatamente como você é."</p>
                <p>Sinta a verdade e a vibração dessas palavras. Repita quantas vezes for necessário até sentir uma mudança, por menor que seja. Este é o primeiro passo para reescrever sua história de amor consigo mesmo(a).</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Eu me vi. Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Qual sua Linguagem de Amor-Próprio?</h3>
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
              Revelar meu Ritual de Amor-Próprio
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual Personalizado</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho do Amor-Próprio Concluído!</h3>
                <p className="text-foreground/80">Lembre-se: o amor-próprio não é um destino, mas uma prática diária. Você plantou uma semente poderosa hoje.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para florescer ainda mais, preparei um guia com 7 afirmações diárias para fortalecer sua autoestima. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/187vuCc-XS7-BJ_Wpv76owpFwhAvHwQvN/preview" className="w-full h-full" allow="autoplay"></iframe>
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
