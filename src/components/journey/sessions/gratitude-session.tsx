"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Sun, User, Home, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import GratitudeIcon from "@/components/icons/gratitude-icon";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Em qual área da sua vida você sente que é mais desafiador praticar a gratidão?",
  options: [
    { value: "circunstancias", text: "Nas circunstâncias atuais da minha vida (trabalho, finanças).", icon: Sun },
    { value: "relacionamentos", text: "Nos meus relacionamentos com outras pessoas.", icon: User },
    { value: "eu-mesmo", text: "Em relação a mim mesmo(a) e ao meu corpo.", icon: Home },
  ],
};

export default function GratitudeSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "circunstancias":
        return {
          title: "O Caçador de Tesouros Cotidianos",
          advice: "Às vezes, o brilho das grandes metas ofusca as pequenas joias do dia a dia. Seu ritual é o 'Inventário de Dádivas'. Ao final do dia, liste TRÊS coisas simples pelas quais você pode ser grato(a) hoje: o café quente, uma música que te animou, o fato de ter uma cama. A prática constante treina seu cérebro a procurar o que está funcionando, em vez de focar apenas no que falta. Isso muda sua frequência vibracional para atrair mais do mesmo.",
        };
      case "relacionamentos":
        return {
          title: "O Espelho da Apreciação",
          advice: "É fácil focar nos defeitos ou nas faltas das pessoas ao nosso redor. O desafio é enxergar a luz nelas. Seu ritual é o do 'Envio de Gratidão Silenciosa'. Escolha uma pessoa com quem a relação é desafiadora. Feche os olhos e encontre UMA coisa, por menor que seja, pela qual você pode ser grato(a) nessa pessoa ou no que ela te ensinou. Envie esse sentimento a ela em pensamento. Isso não é sobre o outro, é sobre limpar sua própria energia em relação a ele.",
        };
      case "eu-mesmo":
        return {
          title: "O Jardineiro do Templo Interior",
          advice: "Você busca fora a validação que precisa florescer por dentro. Seu corpo é seu templo sagrado nesta jornada. Seu ritual é o 'Agradecimento ao Corpo'. Em frente ao espelho ou durante o banho, escolha uma parte do seu corpo e agradeça sinceramente por sua função. 'Obrigado, pés, por me sustentarem o dia todo'. 'Obrigado, mãos, por me permitirem criar'. Comece a tratar seu corpo como um aliado precioso, e sua relação com ele se transformará.",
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
              <GratitudeIcon className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Gratidão. A gratidão é a chave-mestra que abre as portas para a alegria, a abundância e a paz.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual simples para ancorar sua consciência no poder do agora.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Apreciação <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: Os 5 Sentidos</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Onde quer que você esteja, pare por um momento. Respire fundo.</p>
                <p><strong>Veja:</strong> Encontre 5 coisas que você pode ver ao seu redor. Agradeça pelas cores, formas e pela sua capacidade de enxergar.</p>
                <p><strong>Sinta:</strong> Sinta 4 coisas em seu corpo. A roupa em sua pele, o chão sob seus pés. Agradeça pelo seu corpo e suas sensações.</p>
                <p><strong>Ouça:</strong> Ouça 3 sons diferentes. Um pássaro, o silêncio, sua respiração. Agradeça pela sua capacidade de ouvir.</p>
                <p><strong>Cheire:</strong> Sinta 2 cheiros distintos. O aroma do ambiente, o seu perfume. Agradeça pelo seu olfato.</p>
                <p><strong>Saboreie:</strong> Sinta 1 sabor em sua boca. O gosto do café, da água. Agradeça pelo seu paladar.</p>
                <p>Você acabou de se conectar plenamente com o presente. A gratidão mora aqui.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Estou presente. Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Cultivando o Jardim da Gratidão</h3>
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
              Receber meu Ritual de Gratidão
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Gratidão</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Gratidão Concluído!</h3>
                <p className="text-foreground/80">Você ativou um dos superpoderes da alma. A gratidão transforma o que temos em suficiente.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A gratidão é um músculo. Para te ajudar a fortalecê-lo, preparei um material com um desafio de 7 dias de gratidão. Acesse abaixo:</p>
                         <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1S7ajYze7yrITx1DBGXZdVj_bi5_QOFIx/preview" className="w-full h-full" allow="autoplay"></iframe>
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
