"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Wind, Moon, Sun, PersonStanding } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Ao fechar os olhos e se conectar com seu corpo agora, qual é a primeira necessidade que ele comunica?",
  options: [
    { value: "movimento", text: "Energia estagnada, um desejo de se mover, alongar, dançar.", icon: Sun },
    { value: "descanso", text: "Cansaço, uma necessidade profunda de quietude, repouso e silêncio.", icon: Moon },
    { value: "nutricao", text: "Um anseio por nutrição, seja por alimentos, toque ou afeto.", icon: Wind },
  ],
};

export default function SacredBodySession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "movimento":
        return {
          title: "O Rio que Precisa Fluir",
          advice: "Seu corpo anseia por movimento para liberar energia estagnada. Não precisa ser um exercício intenso. O ritual é a 'Dança da Libertação'. Coloque uma música que você ama e mova seu corpo livremente por 5 minutos, sem julgamento. Estique, pule, balance. Deixe seu corpo te guiar. O objetivo é fazer a energia circular e honrar o desejo do seu corpo por expressão.",
        };
      case "descanso":
        return {
          title: "O Templo que Pede Silêncio",
          advice: "Em um mundo que exige constante produtividade, o descanso é um ato revolucionário de autocuidado. Seu corpo pede uma pausa. O ritual é o 'Santuário do Repouso'. Encontre um lugar confortável, desligue as notificações e permita-se 10 minutos de inércia total. Apenas deite-se e respire. Visualize cada parte do seu corpo relaxando e se entregando ao apoio abaixo de você. O descanso profundo é onde a cura e a regeneração acontecem.",
        };
      case "nutricao":
        return {
          title: "A Terra que Pede Cuidado",
          advice: "Seu corpo está pedindo para ser nutrido, e isso vai além da comida. Pode ser a nutrição da alma. Seu ritual é o 'Toque de Compaixão'. Coloque as mãos em uma parte do seu corpo que se sinta tensa ou necessitada. Respire nessa área e envie calor e gratidão de suas mãos para o seu corpo. Se possível, prepare uma bebida quente, como um chá de ervas, e beba-a lentamente, sentindo o calor e o cuidado preenchendo você.",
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
              <PersonStanding className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho do Corpo Sagrado. Seu corpo não é apenas um veículo; é seu parceiro, seu guia e seu lar nesta jornada terrena.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual para honrar e ouvir este templo sagrado.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Escuta <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: A Escuta Corporal</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Sente-se ou deite-se confortavelmente. Feche os olhos e respire fundo três vezes.</p>
                <p>Comece levando sua atenção para os seus pés. Sinta-os. Agradeça-os por te sustentarem. Existe alguma sensação neles? Calor, frio, formigamento? Apenas observe, sem julgar.</p>
                <p>Suba lentamente sua atenção pelas pernas, tronco, braços, até chegar ao topo da cabeça. Em cada parte, faça uma pausa e apenas escute. O que seu corpo está tentando te dizer hoje?</p>
                <p>Não há resposta certa ou errada. O objetivo é praticar a escuta, reconectando-se com a inteligência inata do seu corpo.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Eu ouvi meu corpo. Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">A Mensagem do Templo</h3>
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
              Revelar meu Ritual de Cuidado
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Cuidado</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho do Corpo Sagrado Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo poderoso para honrar seu templo sagrado.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A relação com o corpo é construída no dia a dia. Para te apoiar, preparei um material com 3 receitas de banhos energéticos para nutrir corpo e alma. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/135EVgWW5VB5K2rd9HE82BZFvSdQ7FBtq/preview" className="w-full h-full" allow="autoplay"></iframe>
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
