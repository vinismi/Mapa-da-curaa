"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Leaf, Sparkles, HeartPulse, CheckCircle } from "lucide-react";

type Step = "intro" | "meditation" | "quiz" | "results" | "final";
type Answers = {
  q1: string;
  q2: string;
  q3: string;
};

const quizQuestions = [
  {
    id: "q1",
    question: "Com que frequência você se sente esgotado(a) ou sem energia, mesmo após uma boa noite de sono?",
    options: ["Frequentemente", "Às vezes", "Raramente"],
  },
  {
    id: "q2",
    question: "Você reserva um tempo na sua semana para práticas de autocuidado que te reenergizam (como meditação, hobbies, contato com a natureza)?",
    options: ["Sim, regularmente", "Tento, mas nem sempre consigo", "Não, raramente tenho tempo"],
  },
  {
    id: "q3",
    question: "Como você lida com ambientes ou pessoas com energia que você percebe como 'pesada' ou 'negativa'?",
    options: ["Absorvo tudo e me sinto mal depois", "Tento me proteger ou me afastar", "Consigo manter meu equilíbrio e não me afetar tanto"],
  },
];


export default function HealthSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<Answers>({ q1: "", q2: "", q3: "" });

  const handleAnswerChange = (questionId: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const calculateResult = () => {
    let score = 0;
    if (answers.q1 === "Raramente") score++;
    if (answers.q1 === "Às vezes") score += 0.5;
    
    if (answers.q2 === "Sim, regularmente") score++;
    if (answers.q2 === "Tento, mas nem sempre consigo") score += 0.5;

    if (answers.q3 === "Consigo manter meu equilíbrio e não me afetar tanto") score++;
    if (answers.q3 === "Tento me proteger ou me afastar") score += 0.5;
    
    if (score >= 2.5) {
        return {
            title: "Guardião(ã) da Sua Energia",
            advice: "Sua conexão com sua saúde espiritual é forte! Você já possui ótimas práticas de autocuidado e proteção. Continue nutrindo essa consciência. Para aprofundar, experimente criar um pequeno 'altar' de bem-estar em sua casa com elementos que te tragam paz (cristais, velas, plantas) para ser seu ponto de recarga diária.",
        };
    } else if (score >= 1) {
        return {
            title: "Explorador(a) Consciente",
            advice: "Você está no caminho certo, buscando equilíbrio, mas às vezes as energias externas podem te desestabilizar. Sua jornada agora é sobre consistência. Desafio: escolha UM dia da semana para seu 'compromisso de reenergização'. Pode ser 10 minutos de meditação, um banho de ervas, ou simplesmente ouvir uma música relaxante sem interrupções.",
        };
    } else {
        return {
            title: "Despertar da Sensibilidade",
            advice: "Sua sensibilidade é um dom, mas é hora de aprender a protegê-la para que não te esgote. Sua energia está pedindo atenção e nutrição. Comece com o básico: antes de dormir, visualize uma bolha de luz violeta ao seu redor, limpando e transmutando qualquer energia densa do seu dia. É um primeiro passo poderoso para fortalecer seu campo energético.",
        };
    }
  };

  const renderStep = () => {
    switch (step) {
      case "intro":
        return (
          <div className="space-y-6 text-center animate-fade-in-up">
            <div className="flex justify-center">
                <HeartPulse className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Saúde Espiritual. Aqui, vamos curar e fortalecer seu corpo energético, a base para uma vida plena e equilibrada.
            </p>
            <p className="text-muted-foreground">Vamos começar com uma meditação de limpeza para harmonizar sua energia. Encontre uma posição confortável.</p>
            <Button onClick={() => setStep("meditation")} size="lg">
              Iniciar Meditação <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "meditation":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Meditação Guiada: Limpeza Energética</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                    <p>Feche os olhos e respire fundo três vezes. A cada inspiração, visualize uma luz branca e pura entrando pelo topo da sua cabeça. A cada expiração, solte o cansaço, a tensão e as preocupações.</p>
                    <p>Agora, imagine essa luz branca se expandindo, formando uma esfera de proteção ao seu redor. Ela desce por todo o seu corpo, como uma cascata suave, limpando cada célula, cada órgão.</p>
                    <p>Visualize raízes de luz crescendo da sola dos seus pés, conectando-se profundamente ao centro da Terra. Sinta a energia estável e acolhedora da Mãe Terra subindo por essas raízes, nutrindo você.</p>
                    <p>Permaneça nesse estado por alguns instantes, sentindo-se limpo(a), protegido(a) e reenergizado(a). Quando estiver pronto(a), respire fundo novamente e abra os olhos.</p>
                </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me renovado(a), continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );
        
      case "quiz":
        return (
            <div className="space-y-6 animate-fade-in-up">
                <h3 className="font-headline text-xl text-center mb-2 text-primary">Pequena Reflexão</h3>
                <p className="text-muted-foreground text-center">Responda com o coração para entendermos como te guiar melhor.</p>
                <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 space-y-6">
                        {quizQuestions.map(({ id, question, options }) => (
                            <div key={id}>
                                <Label className="font-semibold">{question}</Label>
                                <RadioGroup 
                                    className="mt-2 space-y-2"
                                    onValueChange={(value) => handleAnswerChange(id as keyof Answers, value)}
                                    value={answers[id as keyof Answers]}
                                >
                                    {options.map((option) => (
                                        <div key={option} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary/10 transition-colors">
                                            <RadioGroupItem value={option} id={`${id}-${option}`} />
                                            <Label htmlFor={`${id}-${option}`} className="cursor-pointer">{option}</Label>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Button onClick={() => setStep("results")} className="w-full" disabled={Object.values(answers).some(a => a === "")}>
                    Ver meu Conselho <Sparkles className="ml-2" />
                </Button>
            </div>
        )
      
      case "results":
        const result = calculateResult();
        return (
            <div className="space-y-6 text-center animate-fade-in-up">
                <h3 className="font-headline text-2xl text-primary">{result.title}</h3>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-primary/90"><Leaf /> Seu Conselho Personalizado</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-line text-foreground/80">{result.advice}</p>
                    </CardContent>
                </Card>
                 <Button onClick={() => setStep("final")} className="w-full">
                    Concluir esta jornada <ArrowRight className="ml-2" />
                </Button>
            </div>
        )
      case "final":
        return (
            <div className="space-y-6 text-center animate-fade-in-up">
                <div className="flex justify-center">
                    <CheckCircle className="w-16 h-16 text-green-500 animate-pulse" />
                </div>
                <h3 className="font-headline text-2xl text-primary">Caminho da Saúde Espiritual Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo importante para fortalecer sua energia vital.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para aprofundar ainda mais, preparei um material exclusivo para você. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1ZBOHpN-eLe5HdJNG4EjSZ71fL2gP3XFA/preview" className="w-full h-full" allow="autoplay"></iframe>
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
