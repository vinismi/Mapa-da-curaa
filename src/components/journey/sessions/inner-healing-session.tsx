"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, HeartHandshake, EyeOff, Repeat, PenSquare, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Quando uma memória dolorosa do passado ressurge, qual é a sua reação mais comum?",
  options: [
    { value: "ignorar", text: "Eu a ignoro e me distraio com outras coisas.", icon: EyeOff },
    { value: "ruminar", text: "Eu revivo a situação repetidamente em minha mente.", icon: Repeat },
    { value: "acolher", text: "Eu permito que o sentimento venha, observo e tento entender sua mensagem.", icon: PenSquare },
  ],
};

export default function InnerHealingSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "ignorar":
        return {
          title: "O Arquiteto de Barreiras",
          advice: "Sua força te ajudou a construir barreiras para não sentir dor, uma estratégia de sobrevivência poderosa. O convite agora é perceber que o que está do outro lado da barreira não é um monstro, mas uma parte sua pedindo para ser vista. Seu ritual é o do 'Reconhecimento Seguro'. Diariamente, reserve um minuto. Feche os olhos e diga: 'Eu reconheço que existe uma dor em mim. Hoje, eu não preciso resolvê-la, apenas reconhecer que ela existe. E está tudo bem'.",
        };
      case "ruminar":
        return {
          title: "O Guardião da Ferida",
          advice: "Você se tornou o guardião da sua ferida, revivendo-a para garantir que nunca mais aconteça. Essa vigilância consome sua energia. O seu ritual é o da 'Libertação da História'. Escreva em um papel a história que você conta a si mesmo sobre essa dor. Leia em voz alta. Depois, queime ou rasgue o papel, não para apagar o fato, mas para liberar a sua obrigação de ser o contador dessa história. Você pode ser mais do que aquilo que te feriu.",
        };
      case "acolher":
        return {
          title: "O Alquimista de Emoções",
          advice: "Você já possui a chave da cura: a disposição para sentir e transformar. Sua prática é avançada, você já está no caminho da alquimia emocional. Seu ritual é a 'Compaixão Ativa'. Coloque a mão sobre o local do corpo onde você mais sente a dor (geralmente o peito ou estômago). Respire nessa área e visualize suas mãos emitindo uma luz suave e quente. Diga a essa parte sua: 'Eu vejo você. Eu sinto você. Eu estou aqui com você'. Você está aprendendo a ser seu próprio curador.",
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
              Bem-vindo(a) ao caminho da Cura Interior. Aqui, não vamos lutar contra o passado, mas sim acolhê-lo com compaixão para que ele possa, finalmente, descansar em paz.
            </p>
            <p className="text-muted-foreground">Vamos começar com um pequeno ritual para abrir o espaço da cura.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Acolhimento <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: O Espaço Seguro</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Feche os olhos e respire fundo. Coloque uma mão em seu coração.</p>
                <p>Traga à mente, de forma suave, uma ferida ou memória que ainda pesa. Não precisa mergulhar nela, apenas observe-a de longe, como se ela fosse um objeto em uma sala.</p>
                <p>Agora, sem julgamento, diga em voz alta ou para si mesmo: "Eu reconheço a sua presença. Eu reconheço a dor que você causou. Por este momento, você tem permissão para existir, sem que eu precise fazer nada."</p>
                <p>Respire fundo mais uma vez, e ao soltar o ar, imagine-se criando um espaço de calma ao redor dessa memória. Você não a está apagando, está apenas tirando dela o poder de controlar o seu presente.</p>
              </CardContent>
            </Card>
            <Button onClick={() => setStep("quiz")} className="w-full">
              Sinto-me pronto(a) para continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "quiz":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Como Você Lida com a Dor?</h3>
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
              Receber meu Conselho de Cura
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
                <h3 className="font-headline text-2xl text-primary">Caminho da Cura Interior Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo corajoso para transformar suas cicatrizes em portais de sabedoria.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">A cura é um processo contínuo. Para te apoiar, preparei um material com práticas diárias para integrar a compaixão em sua vida. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/1ig8d_A9CEW8bscqWKAHhNUkRUIxHfGHJ/preview" className="w-full h-full" allow="autoplay"></iframe>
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
