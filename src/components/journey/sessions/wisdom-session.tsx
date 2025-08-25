"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, ScrollText, Sparkles, Sprout, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";


type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answers = {
  q1: string;
};

export default function WisdomSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<Answers>({ q1: "" });

  const handleAnswerChange = (questionId: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const calculateResult = () => {
    if (answers.q1 === "Conectado") {
        return {
            title: "Ponte entre Mundos",
            advice: "Sua conexão com a sabedoria ancestral já é um farol. Você honra o passado e sente sua força no presente. Seu próximo passo é ser um canal para essa sabedoria. Crie um 'diário ancestral': um caderno onde você escreve cartas para seus antepassados, pedindo conselhos e compartilhando suas vitórias. As respostas virão em sonhos, intuições e sincronicidades.",
        };
    } else if (answers.q1 === "Curioso") {
        return {
            title: "O Arqueólogo da Alma",
            advice: "Você sente o chamado, a curiosidade pelas histórias não contadas da sua linhagem. Há um tesouro aí, esperando para ser descoberto. Comece com um 'mapa de origem': pesquise a história dos seus sobrenomes, os lugares de onde seus avós vieram. Acenda uma vela em honra a eles e peça que te mostrem o caminho. A jornada de descoberta fortalecerá suas raízes.",
        };
    } else {
        return {
            title: "A Semente Adormecida",
            advice: "É natural sentir-se distante de algo que nunca foi ensinado. Mas a sabedoria de seus ancestrais corre em seu sangue, como uma semente esperando para germinar. Seu primeiro ritual é o da 'Água da Memória': coloque um copo de água ao lado da sua cama antes de dormir. Peça para que seus ancestrais te visitem em sonhos e te mostrem um sinal de sua força. Beba a água pela manhã. Esteja atento(a) aos sinais nos próximos dias.",
        };
    }
  };


  const renderStep = () => {
    switch(step) {
      case "intro":
        return (
          <div className="space-y-6 text-center animate-fade-in-up">
            <div className="flex justify-center">
              <ScrollText className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Sabedoria Ancestral. Você é o resultado de milhares de histórias de amor, sobrevivência e coragem. Vamos honrar e acessar essa força.
            </p>
            <p className="text-muted-foreground">Para começar, vamos abrir o portal da gratidão com um pequeno ritual.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual <ArrowRight className="ml-2" />
            </Button>
          </div>
        )
      case "ritual":
        return (
            <div className="space-y-4 animate-fade-in-up">
              <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: Honrando as Raízes</h3>
              <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                      <p>Encontre um momento de silêncio. Feche os olhos.</p>
                      <p>Pense em seus pais, avós e todos que vieram antes de você. Não importa se os conheceu ou como foram as relações. Apenas reconheça que, por causa deles, você está aqui.</p>
                      <p>Coloque a mão em seu coração e diga, em voz alta ou em pensamento: "Eu agradeço por toda a força e por toda a vida que vieram antes de mim. Eu honro suas jornadas. Eu recebo suas bênçãos."</p>
                      <p>Respire fundo, sentindo essa linha do tempo viva dentro de você. Sinta o chão sob seus pés, a base que eles te deram.</p>
                  </CardContent>
              </Card>
              <Button onClick={() => setStep("quiz")} className="w-full">
                Sinto a conexão, continuar <ArrowRight className="ml-2" />
              </Button>
            </div>
          );
      case "quiz":
        return (
            <div className="space-y-6 animate-fade-in-up">
                <h3 className="font-headline text-xl text-center mb-2 text-primary">Pequena Reflexão</h3>
                <p className="text-muted-foreground text-center">Como você descreveria sua conexão com sua ancestralidade hoje?</p>
                <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 space-y-6">
                      <RadioGroup 
                          className="mt-2 space-y-2"
                          onValueChange={(value) => handleAnswerChange("q1", value)}
                          value={answers.q1}
                      >
                          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary/10 transition-colors">
                              <RadioGroupItem value="Distante" id="q1-op1" />
                              <Label htmlFor="q1-op1" className="cursor-pointer">Sinto-me distante, não sei muito sobre eles.</Label>
                          </div>
                          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary/10 transition-colors">
                              <RadioGroupItem value="Curioso" id="q1-op2" />
                              <Label htmlFor="q1-op2" className="cursor-pointer">Tenho curiosidade, mas não sei como me conectar.</Label>
                          </div>
                           <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary/10 transition-colors">
                              <RadioGroupItem value="Conectado" id="q1-op3" />
                              <Label htmlFor="q1-op3" className="cursor-pointer">Sinto uma forte conexão e honro minhas raízes.</Label>
                          </div>
                      </RadioGroup>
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
                        <CardTitle className="flex items-center gap-2 text-primary/90"><Sprout /> Seu Conselho Ancestral</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-line text-foreground/80">{result.advice}</p>
                    </CardContent>
                </Card>
                <Button onClick={() => setStep("final")} className="w-full">
                    Entendido, concluir <ArrowRight className="ml-2" />
                </Button>
            </div>
        )
    case "final":
        return (
            <div className="space-y-6 text-center animate-fade-in-up">
                <div className="flex justify-center">
                    <CheckCircle className="w-16 h-16 text-green-500 animate-pulse" />
                </div>
                <h3 className="font-headline text-2xl text-primary">Caminho da Sabedoria Ancestral Concluído!</h3>
                <p className="text-foreground/80">Você fortaleceu suas raízes e honrou sua história.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para aprofundar ainda mais, preparei um material sobre como construir uma pequena homenagem aos seus ancestrais. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/107Yz7CKMLt5xDL0YnkMHH3Z8H54Jce4J/preview" className="w-full h-full" allow="autoplay"></iframe>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
      default:
        return null;
    }
  }

  return <div>{renderStep()}</div>;
}
