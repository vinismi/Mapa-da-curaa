"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Leaf, Package, Heart, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import ReleaseIcon from "@/components/icons/release-icon";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Qual tipo de apego você sente que mais te impede de avançar?",
  options: [
    { value: "passado", text: "Apego a como as coisas eram, a uma versão antiga de mim.", icon: Leaf },
    { value: "resultado", text: "Apego a um resultado específico, a como as coisas 'deveriam' ser.", icon: Package },
    { value: "pessoas", text: "Apego a pessoas ou relacionamentos que já não me servem.", icon: Heart },
  ],
};

export default function ReleaseSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "passado":
        return {
          title: "O Curador de Memórias",
          advice: "Sua lealdade ao passado é uma força, mas pode te impedir de viver o presente. Desapegar não é esquecer, é honrar o que foi e se abrir para o que é. Seu ritual é o da 'Gratidão e Liberação'. Escreva uma carta agradecendo ao seu eu do passado por tudo que viveu e aprendeu. Depois, dobre a carta e coloque-a em um local simbólico, como uma caixa, dizendo: 'Eu te honro e agora te liberto para que eu possa viver plenamente o hoje'.",
        };
      case "resultado":
        return {
          title: "O Navegador do Fluxo",
          advice: "Sua clareza de visão é um dom, mas o apego excessivo a um único resultado pode gerar ansiedade e te cegar para outras possibilidades mágicas. Seu ritual é o do 'Rio da Confiança'. Feche os olhos e visualize seu desejo como um barquinho de papel. Coloque-o suavemente em um rio de luz, confiando que o rio (o universo) o levará ao melhor destino possível, talvez até melhor do que você imaginou. Sua tarefa é remar no presente, não controlar o curso do rio.",
        };
      case "pessoas":
        return {
          title: "O Arquiteto de Vínculos Saudáveis",
          advice: "Seu coração é grande, mas às vezes, por amor, seguramos laços que precisam ser transformados ou liberados para o bem de todos. Seu ritual é o do 'Corte do Cordão de Luz'. Visualize a pessoa e o cordão energético que os une. Agradeça por tudo que foi compartilhado. Envie amor incondicional através do cordão e, em seguida, visualize uma tesoura de luz cortando-o com amor e respeito, liberando ambos para seguirem seus caminhos em paz.",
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
              <ReleaseIcon className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho do Desapego. Desapegar não é perder, é ganhar espaço, leveza e liberdade para receber o novo.
            </p>
            <p className="text-muted-foreground">Vamos começar com um ritual para identificar o que está pronto para ser liberado.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual da Leveza <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: A Exalação que Solta</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Sente-se confortavelmente e feche os olhos. Inspire profundamente, imaginando que você está reunindo tudo o que pesa: preocupações, controles, mágoas.</p>
                <p>Segure o ar por um instante, sentindo esse peso concentrado em seus pulmões.</p>
                <p>Agora, expire pela boca com um suspiro audível e longo. Ao fazer isso, visualize toda essa energia densa saindo de você como uma fumaça cinza, se dissolvendo no ar.</p>
                <p>Repita três vezes. A cada exalação, sinta-se mais leve, mais presente e com mais espaço interno. Você está criando o vácuo para que o universo possa preenchê-lo com novidades.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me mais leve. Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Identificando as Âncoras</h3>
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
              Receber meu Ritual de Liberação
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Liberação</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho do Desapego Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo corajoso para viver com mais leveza e confiança no fluxo da vida.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">O desapego é uma prática contínua. Para te apoiar, preparei um material com um exercício de 'limpeza de armário' mental e físico. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1ZVvfgi4szU3EmJaQZkKFxUXkWH-y_Apy/preview" className="w-full h-full" allow="autoplay"></iframe>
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
