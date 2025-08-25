"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Compass, Lightbulb, Heart, Target, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "quiz" | "results" | "final";
type Answers = {
  passion: string;
  talent: string;
  problem: string;
};

const quizQuestions = {
  passion: {
    question: "O que te faz sentir mais vivo(a) e energizado(a)?",
    options: [
      { value: "criar", text: "Criar, construir e expressar ideias.", icon: Lightbulb },
      { value: "ajudar", text: "Ajudar, curar e apoiar os outros.", icon: Heart },
      { value: "organizar", text: "Organizar, resolver problemas e criar sistemas.", icon: Target },
    ],
  },
  talent: {
    question: "Qual talento natural as pessoas mais reconhecem em você?",
    options: [
        { value: "comunicar", text: "Sua capacidade de comunicar, ensinar e inspirar.", icon: Lightbulb },
        { value: "sentir", text: "Sua empatia, intuição e sensibilidade.", icon: Heart },
        { value: "fazer", text: "Sua habilidade de realizar, analisar e executar.", icon: Target },
    ],
  },
  problem: {
    question: "Se pudesse resolver um grande problema no mundo, qual seria?",
    options: [
        { value: "falta_de_beleza", text: "A falta de beleza, alegria e expressão artística.", icon: Lightbulb },
        { value: "sofrimento", text: "O sofrimento, a dor e a desconexão entre as pessoas.", icon: Heart },
        { value: "caos", text: "A desordem, a confusão e a falta de clareza.", icon: Target },
    ],
  },
};

export default function PurposeSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<Answers>({ passion: "", talent: "", problem: "" });

  const handleAnswerChange = (questionId: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };
  
  const allQuestionsAnswered = Object.values(answers).every(a => a !== "");

  const calculateResult = () => {
    const scores = { criar: 0, ajudar: 0, organizar: 0 };
    scores[answers.passion as keyof typeof scores]++;
    scores[answers.talent as keyof typeof scores]++;
    scores[answers.problem.split('_').pop() as keyof typeof scores]++;
    
    const dominantArchetype = Object.keys(scores).reduce((a, b) => scores[a as keyof typeof scores] > scores[b as keyof typeof scores] ? a : b);

    switch (dominantArchetype) {
      case "criar":
        return {
          title: "O Arquétipo do Artista",
          advice: "Seu propósito está intrinsecamente ligado à criação, à expressão e a trazer mais beleza e inspiração ao mundo. Você é um canal para o novo. Sua jornada é sobre confiar na sua visão única e dar forma às suas ideias, seja através da arte, da escrita, da inovação ou de novas formas de pensar. Seu desafio é superar o medo do julgamento e permitir que sua luz criativa brilhe sem restrições. Comece hoje: dedique 15 minutos a uma atividade puramente criativa, sem objetivo final, apenas pelo prazer de criar.",
        };
      case "ajudar":
        return {
          title: "O Arquétipo do Curador",
          advice: "Sua alma vibra na frequência do cuidado, da compaixão e da conexão humana. Seu propósito é ser uma ponte, um ponto de apoio e um agente de cura no mundo. Você prospera ao servir, ouvir e criar espaços seguros para os outros. Sua jornada é sobre aprender a nutrir a si mesmo com a mesma intensidade que nutre os outros, estabelecendo limites saudáveis para não se esgotar. Comece hoje: pergunte a alguém (ou a si mesmo): 'Como posso te apoiar de verdade agora?'. Ouça a resposta com o coração aberto.",
        };
      case "organizar":
        return {
          title: "O Arquétipo do Arquiteto",
          advice: "Você tem o dom de ver a estrutura por trás do caos e de encontrar soluções práticas para problemas complexos. Seu propósito é trazer clareza, ordem e eficiência ao mundo. Você é um mestre em transformar confusão em sistema, ideias em planos de ação. Sua jornada é sobre equilibrar a lógica com a intuição, entendendo que nem tudo pode ser planejado e que a flexibilidade é uma força. Comece hoje: identifique uma pequena área de 'caos' na sua vida (uma gaveta, um projeto) e crie um plano simples de 3 passos para organizá-la.",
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
              <Compass className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho do Propósito de Vida. Propósito não é um destino final, mas a bússola que guia suas escolhas e te dá direção, mesmo em meio à neblina.
            </p>
            <p className="text-muted-foreground">Vamos juntos encontrar as direções que sua alma já aponta.</p>
            <Button onClick={() => setStep("quiz")} size="lg">
              Começar a Explorar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-8 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">A Bússola da Alma</h3>
            {Object.entries(quizQuestions).map(([key, q]) => (
              <Card key={key} className="bg-card/30 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-primary/90">{q.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup onValueChange={(value) => handleAnswerChange(key as keyof Answers, value)} value={answers[key as keyof Answers]}>
                    {q.options.map((option) => (
                      <div key={option.value} className="flex items-start space-x-3 p-3 rounded-lg border border-transparent hover:bg-primary/10 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10">
                        <RadioGroupItem value={option.value} id={`${key}-${option.value}`} />
                        <Label htmlFor={`${key}-${option.value}`} className="flex items-center gap-2 cursor-pointer">
                          <option.icon className="w-5 h-5 text-primary/80" /> {option.text}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}
            <Button onClick={() => setStep("results")} className="w-full" disabled={!allQuestionsAnswered}>
              Revelar meu Arquétipo de Propósito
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Sua Direção Interior</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho do Propósito de Vida Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo importante para alinhar sua jornada com sua essência.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">Para aprofundar ainda mais, preparei um material sobre como integrar seu arquétipo no dia a dia. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1qGqYurJusjyuhuEoxZqz6KbFBtQNNgn5/preview" className="w-full h-full" allow="autoplay"></iframe>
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
