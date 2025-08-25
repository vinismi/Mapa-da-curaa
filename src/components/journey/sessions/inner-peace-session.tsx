"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Wind, BrainCircuit, Ear, Sun, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "breathing" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Qual é o principal 'ruído' que perturba sua paz interior?",
  options: [
    { value: "future", text: "Preocupações excessivas com o futuro e ansiedade.", icon: BrainCircuit },
    { value: "past", text: "Pensamentos repetitivos sobre o passado e arrependimentos.", icon: Ear },
    { value: "present", text: "Agitação do dia a dia e dificuldade em desacelerar.", icon: Sun },
  ],
};

export default function InnerPeaceSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "future":
        return {
          title: "O Jardineiro do Amanhã",
          advice: "Sua mente é um campo fértil para o futuro, mas a ansiedade pode plantar sementes de ervas daninhas. O seu ritual é o 'Pote da Entrega'. Encontre um pote ou caixa. Todas as noites, escreva em um papel uma preocupação sobre o futuro e coloque-a no pote. Ao fechá-lo, diga: 'Eu entrego esta preocupação e confio no fluxo da vida'. Isso te ajudará a esvaziar a mente antes de dormir e a treinar a confiança.",
        };
      case "past":
        return {
          title: "O Curador de Memórias",
          advice: "O passado te visita com frequência, buscando resolução. Honre essas memórias, mas não se torne prisioneiro delas. Seu ritual é o da 'Libertação pela Água'. Pegue um copo com água e, para cada pensamento ou arrependimento que vier, fale para a água. Depois, jogue essa água em terra ou em água corrente, visualizando a energia daquela memória sendo transmutada e liberada. Você não apaga o passado, mas limpa sua carga emocional.",
        };
      case "present":
        return {
          title: "O Mestre do Momento",
          advice: "Sua energia é vibrante, mas a agitação do mundo te impede de encontrar a calma que já existe em você. Seu ritual é a 'Pausa Sagrada'. Três vezes ao dia, programe um alarme para tocar. Quando ele tocar, pare tudo o que estiver fazendo por apenas um minuto. Feche os olhos, respire fundo uma vez e observe um objeto ao seu redor com total atenção. Essa micro-pausa treina sua mente a retornar ao presente e a encontrar paz na simplicidade.",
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
              <Wind className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Paz Interior. Aqui, não buscamos silenciar o mundo, mas encontrar o silêncio que já existe dentro de nós, mesmo em meio à tempestade.
            </p>
            <p className="text-muted-foreground">Vamos começar com um exercício simples para ancorar sua mente no agora.</p>
            <Button onClick={() => setStep("breathing")} size="lg">
              Iniciar Exercício de Ancoragem <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "breathing":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">A Âncora da Respiração</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Sente-se confortavelmente, com a coluna ereta, mas relaxada. Feche suavemente os olhos.</p>
                <p>Inspire profundamente pelo nariz, contando mentalmente até 4. Sinta o ar preenchendo seus pulmões.</p>
                <p>Segure o ar por um instante, apenas sinta a pausa. Sem tensão.</p>
                <p>Expire lentamente pela boca, contando mentalmente até 6. Solte o ar, o som, o peso. Deixe ir.</p>
                <p>Repita este ciclo por cinco vezes, focando apenas no som e na sensação da sua respiração. Ela é sua âncora para o momento presente.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me mais presente, continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Identificando o Ruído</h3>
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
              Receber meu Ritual de Serenidade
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Serenidade</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Paz Interior Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo importante para cultivar a serenidade.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para aprofundar ainda mais, preparei um material exclusivo para você sobre como criar um santuário de paz em sua casa. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1ZX5gpEVNppvSoO57aIyhmclWvlbflCrA/preview" className="w-full h-full" allow="autoplay"></iframe>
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
