"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Brain, Heart, Radio } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import IntuitionIcon from "@/components/icons/intuition-icon";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Quando você precisa tomar uma decisão importante, mas não tem todos os dados, como sua intuição geralmente se manifesta?",
  options: [
    { value: "sentimento", text: "Como um 'sentimento visceral' no estômago ou no peito (bom ou ruim).", icon: Heart },
    { value: "voz", text: "Como uma 'voz' ou pensamento súbito e claro que parece vir do nada.", icon: Radio },
    { value: "imagem", text: "Como uma imagem mental, um 'flash' ou um sonho que me mostra algo.", icon: Brain },
  ],
};

export default function IntuitionSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "sentimento":
        return {
          title: "O Canal Cinestésico",
          advice: "Sua intuição fala através do seu corpo. Ele é seu sistema de GPS mais preciso, e a chave é aprender a confiar nas sensações. Seu ritual é o 'Check-in Corporal'. Antes de uma decisão, feche os olhos, respire fundo e pergunte: 'Corpo, o que você sente sobre a opção A?'. Note se há expansão ou contração, leveza ou peso. Faça o mesmo para a opção B. Seu corpo conhece a resposta antes da sua mente.",
        };
      case "voz":
        return {
          title: "O Canal Auditivo",
          advice: "Sua intuição se manifesta como uma clareza de pensamento, uma voz interior que corta o ruído mental. O desafio é diferenciar essa voz da voz da ansiedade ou do ego. A voz da intuição é calma, neutra e direta. Seu ritual é o 'Diário Intuitivo'. Tenha um caderno e, quando tiver uma dúvida, escreva a pergunta. Relaxe, respire e escreva a primeira resposta que vier à mente, sem julgar. Você se surpreenderá com a sabedoria que emerge.",
        };
      case "imagem":
        return {
          title: "O Canal Visual",
          advice: "Você é um visionário. Sua intuição se comunica através de símbolos, sonhos e imagens mentais. É uma forma poderosa, mas que requer interpretação. Seu ritual é o 'Oráculo Pessoal'. Quando buscar orientação, peça um símbolo ou imagem antes de dormir. Ao acordar, anote o que viu, mesmo que não faça sentido. Mantenha um 'dicionário de símbolos' e observe os padrões. O universo está te enviando mensagens visuais.",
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
              <IntuitionIcon className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Intuição. Em um mundo de ruído externo, sua maior bússola é a voz silenciosa que habita dentro de você.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual para sintonizar sua rádio interior.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Sintonizar Agora <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: Silenciando o Rádio Mental</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Imagine que sua mente é um rádio antigo, com várias estações tocando ao mesmo tempo: a estação das preocupações, a dos deveres, a das críticas...</p>
                <p>Feche os olhos. Respire fundo. Visualize um grande botão de volume na sua frente. Gire esse botão lentamente para a esquerda, diminuindo o volume de todas as estações mentais. Deixe o som se tornar um sussurro distante.</p>
                <p>Agora, no silêncio que se abre, procure por uma estação diferente. Uma estação quase inaudível, sem estática, que transmite uma sensação de calma, clareza e 'saber'. Esta é a frequência da sua intuição.</p>
                <p>Não precisa entender a mensagem ainda. Apenas se acostume a encontrar essa frequência. É aqui que sua sabedoria interior fala.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Frequência sintonizada. Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Como sua Intuição Fala com Você?</h3>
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
              Decodificar minha Sabedoria Interior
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Conexão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-foreground/80">{result.advice}</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("final")} className="w-full">
                Entendi, concluir <ArrowRight className="ml-2" />
            </Button>
          </div>
        );
        
      case "final":
        return (
            <div className="space-y-6 text-center animate-fade-in-up">
                <div className="flex justify-center">
                    <CheckCircle className="w-16 h-16 text-green-500 animate-pulse" />
                </div>
                <h3 className="font-headline text-2xl text-primary">Caminho da Intuição Concluído!</h3>
                <p className="text-foreground/80">Você fortaleceu a conexão com sua bússola interior. Confie nela.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A intuição é um músculo. Para te ajudar a fortalecê-lo, preparei um material com um desafio de 7 dias de mini-decisões intuitivas. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1r6DFZixyg-1ZaFNu-KBUndIyCTEDh3wa/preview" className="w-full h-full" allow="autoplay"></iframe>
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
