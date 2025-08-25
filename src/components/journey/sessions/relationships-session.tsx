"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, HeartHandshake, VenetianMask, Anchor, GitBranch, CheckCircle } from "lucide-react";

type Step = "intro" | "quiz" | "results" | "final";
type Answers = {
  q1: string;
};

const quizQuestion = {
  id: "q1",
  question: "Quando você pensa em um novo relacionamento (amoroso ou amizade), qual é o seu primeiro sentimento ou impulso?",
  options: [
    { value: "apego", text: "Um medo de que a pessoa se afaste ou me abandone.", icon: Anchor },
    { value: "independencia", text: "Uma necessidade de manter meu espaço e independência a todo custo.", icon: VenetianMask },
    { value: "equilibrio", text: "Uma abertura para construir a conexão, mantendo minha individualidade.", icon: GitBranch },
  ],
};

export default function RelationshipsSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState("");

  const calculateResult = () => {
    switch (answer) {
      case "apego":
        return {
          title: "A Dança da Segurança",
          advice: "Sua alma anseia por conexão profunda, o que é lindo. O desafio é encontrar segurança dentro de você, e não apenas no outro. Seu ritual é o da 'Auto-Suficiência Afetiva': todos os dias, antes de se conectar com os outros, conecte-se com você. Coloque a mão no coração, respire fundo e diga: 'Eu sou meu porto seguro. O amor que eu busco já habita em mim'.",
        };
      case "independencia":
        return {
          title: "A Fortaleza e a Ponte",
          advice: "Você construiu uma fortaleza de independência, um sinal de grande força. Agora, o convite é para construir pontes. O medo da vulnerabilidade pode estar te impedindo de viver trocas mais ricas. Seu ritual é o do 'Espelho da Confiança': olhe-se nos olhos no espelho e afirme: 'É seguro ser vulnerável. É seguro confiar. Eu abro meu coração para conexões que me nutrem'.",
        };
      case "equilibrio":
        return {
          title: "O Jardineiro das Relações",
          advice: "Você já entende que relacionamentos são como jardins, que precisam de cuidado, espaço e liberdade para florescer. Sua prática é avançada: a 'Nutrição Consciente'. Uma vez por semana, escolha um relacionamento importante e envie uma intenção positiva para essa pessoa. Visualize-a feliz e em paz. Essa energia fortalece os laços de forma sutil e poderosa.",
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
              <HeartHandshake className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho dos Relacionamentos. Nossas conexões são espelhos da nossa alma. Vamos aprender a polir esse espelho para refletir mais amor e harmonia.
            </p>
            <p className="text-muted-foreground">Relacionar-se é uma troca de energia. Vamos entender como a sua energia flui nessas trocas.</p>
            <Button onClick={() => setStep("quiz")} size="lg">
              Começar Reflexão <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Reflexão sobre Conexões</h3>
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
              Ver meu Conselho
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
                <h3 className="font-headline text-2xl text-primary">Caminho das Relações Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo importante para cultivar relações mais saudáveis e conscientes.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A qualidade de suas relações começa na relação que você tem consigo mesmo(a). Para aprofundar, preparei um material sobre as 5 linguagens do amor. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/18T9th9KG-K8h-aD0qMRA3HNezbCxBHhV/preview" className="w-full h-full" allow="autoplay"></iframe>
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
