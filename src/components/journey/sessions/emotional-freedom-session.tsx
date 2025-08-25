"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Feather, Scissors, Bot, Layers, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Quando uma emoção intensa (como raiva, tristeza ou medo) surge, o que você tende a fazer?",
  options: [
    { value: "reprimir", text: "Eu tento suprimir a emoção, fingindo que não está lá.", icon: Bot },
    { value: "explodir", text: "Eu sou dominado(a) pela emoção e a expresso intensamente, às vezes me arrependendo depois.", icon: Layers },
    { value: "observar", text: "Eu procuro observar a emoção sem julgamento, entendendo que ela é passageira.", icon: Feather },
  ],
};

export default function EmotionalFreedomSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "reprimir":
        return {
          title: "O Alquimista da Expressão",
          advice: "Sua força está no controle, mas emoções suprimidas se tornam energia estagnada no corpo. Liberdade não é não sentir, é sentir sem se afogar. Seu ritual é o da 'Expressão Segura'. Pegue um papel e escreva livremente tudo o que a emoção quer dizer, sem filtros. Ou soque um travesseiro. Dê uma vazão física e segura à energia presa. O objetivo não é entender, mas mover a energia para que ela não vire uma pedra.",
        };
      case "explodir":
        return {
          title: "O Observador da Tempestade",
          advice: "Suas emoções são poderosas e autênticas. O desafio é não se identificar com a tempestade, mas ser o céu que a observa passar. Seu ritual é a 'Pausa dos 90 Segundos'. Quando sentir a onda emocional subindo, pare. Respire fundo e apenas observe as sensações no seu corpo por 90 segundos, sem agir. A ciência mostra que esse é o tempo que a química da emoção leva para passar pelo corpo. Você está aprendendo a surfar a onda em vez de ser levado por ela.",
        };
      case "observar":
        return {
          title: "O Mestre da Impermanência",
          advice: "Você já possui uma sabedoria profunda: a consciência de que você não é suas emoções. Você já pratica a liberdade emocional. Seu ritual é o do 'Agradecimento à Emoção'. Quando uma emoção surgir, observe-a e depois agradeça pela mensagem que ela trouxe. 'Obrigado, raiva, por me mostrar um limite que foi cruzado'. 'Obrigado, tristeza, por me mostrar o que é importante para mim'. Isso transforma as emoções de inimigas em aliadas.",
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
              <Feather className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho da Liberdade Emocional. Aqui, aprendemos que a verdadeira liberdade não é a ausência de emoções, mas a habilidade de senti-las sem nos tornarmos seus prisioneiros.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual para cortar as amarras que te prendem.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Liberação <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: Cortando os Cordões</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary/90"><Scissors /> Visualização Guiada</CardTitle>
                </CardHeader>
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Feche os olhos e respire fundo. Imagine que do seu corpo saem vários cordões energéticos que te conectam a pessoas, situações ou sentimentos do passado que ainda pesam.</p>
                <p>Visualize esses cordões. Não precisa saber o que cada um significa. Apenas observe suas cores, texturas e para onde eles vão.</p>
                <p>Agora, visualize uma tesoura de luz dourada em suas mãos. Sinta seu poder e sua precisão. Com uma intenção clara de se libertar, comece a cortar cada um desses cordões. A cada corte, diga mentalmente: 'Eu te libero com amor. Eu me libero com amor'.</p>
                <p>Veja as pontas dos cordões se dissolvendo em luz, tanto em você quanto na outra ponta. Sinta o espaço vazio sendo preenchido por sua própria energia, limpa e vibrante. Sinta a leveza de estar conectado(a) apenas ao seu próprio poder.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me mais leve, continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Navegando as Emoções</h3>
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
              Receber meu Ritual de Liberdade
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Liberdade</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Liberdade Emocional Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo poderoso para se tornar o mestre de suas emoções, e não seu escravo.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A liberdade é uma prática constante. Para te apoiar, preparei um material com técnicas diárias para manter seu estado de leveza e soberania. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/12z_yfT79yN0VJecOvq19Xz3vEKDdgufw/preview" className="w-full h-full" allow="autoplay"></iframe>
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
