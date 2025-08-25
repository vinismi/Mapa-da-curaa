"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, HandHeart, Scale, ShieldQuestion, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Step = "intro" | "ritual" | "quiz" | "results" | "final";
type Answer = string;

const quizQuestion = {
  id: "q1",
  question: "Qual é o seu maior obstáculo para perdoar (a si mesmo(a) ou aos outros)?",
  options: [
    { value: "injustica", text: "A sensação de que não é justo, que a dor causada não foi 'paga'.", icon: Scale },
    { value: "medo", text: "O medo de que perdoar signifique ser vulnerável ou se machucar novamente.", icon: ShieldQuestion },
    { value: "identidade", text: "Não saber quem você seria sem essa mágoa ou história.", icon: HandHeart },
  ],
};

export default function ForgivenessSession() {
  const [step, setStep] = useState<Step>("intro");
  const [answer, setAnswer] = useState<Answer>("");

  const calculateResult = () => {
    switch (answer) {
      case "injustica":
        return {
          title: "O Juiz Interior",
          advice: "Você busca equilíbrio e justiça, o que é nobre. No entanto, ao se apegar à balança da justiça, você carrega o peso de ambos os pratos. Perdoar não é absolver o outro, é liberar a si mesmo do papel de juiz. Seu ritual é o da 'Devolução Energética'. Escreva uma carta (que não será enviada) para a pessoa ou situação, detalhando toda a injustiça. Ao final, escreva: 'Eu te devolvo a responsabilidade por seus atos. Eu me recuso a carregar este peso por mais tempo'. Queime ou rasgue a carta, visualizando a energia da injustiça voltando à sua origem.",
        };
      case "medo":
        return {
          title: "O Protetor da Ferida",
          advice: "Sua mágoa se tornou um escudo para evitar futuras dores. É uma estratégia de proteção, mas que também te impede de viver com o coração aberto. Perdoar não é esquecer ou se reconciliar, é soltar a corrente que te prende ao passado. Seu ritual é o do 'Escudo de Luz'. Visualize-se dentro de uma esfera de luz dourada e protetora. De dentro desse espaço seguro, olhe para a situação que precisa de perdão e diga: 'Eu estou seguro(a). Eu posso te perdoar à distância, sem precisar me expor novamente. Eu me liberto do medo'.",
        };
      case "identidade":
        return {
          title: "O Guardião da História",
          advice: "A dor e a mágoa se tornaram parte de quem você é, uma história que você se conta. Liberar isso pode parecer como perder uma parte de si. Seu ritual é a 'Reescrita do Futuro'. Pegue um caderno e escreva no topo: 'Quem sou eu sem esta história?'. Liste todas as qualidades, sonhos e possibilidades que poderiam florescer se o espaço ocupado pela mágoa fosse liberado. O perdão, aqui, não é sobre apagar o passado, mas sobre criar um futuro maior do que ele.",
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
              <HandHeart className="w-16 h-16 text-primary animate-glow" />
            </div>
            <p className="text-lg text-foreground/80">
              Bem-vindo(a) ao caminho do Perdão. Perdoar não é um presente que você dá aos outros, é um ato de autocompaixão e libertação para si mesmo(a).
            </p>
            <p className="text-muted-foreground">Vamos iniciar soltando simbolicamente um peso que você carrega.</p>
            <Button onClick={() => setStep("ritual")} size="lg">
              Iniciar Ritual de Liberação <ArrowRight className="ml-2" />
            </Button>
          </div>
        );

      case "ritual":
        return (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Ritual: A Pedra no Sapato</h3>
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 space-y-3 text-left whitespace-pre-line text-foreground/80">
                <p>Feche os olhos. Imagine que você está caminhando e há uma pedra em seu sapato. A cada passo, ela te machuca e te lembra que está ali. Essa pedra é a mágoa que você carrega.</p>
                <p>Agora, visualize-se parando, tirando o sapato e pegando essa pedra na mão. Olhe para ela. Reconheça seu peso, sua forma, a dor que ela causou.</p>
                <p>Agradeça à pedra pela lição que ela te ensinou sobre onde você não deveria pisar. E então, com uma expiração profunda, visualize-se jogando essa pedra para longe. Sinta o alívio imediato no seu pé e no seu coração.</p>
                <p>Você não precisa mais caminhar com essa dor. Você escolhe a leveza.</p>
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
            <h3 className="font-headline text-xl text-center mb-2 text-primary">Identificando as Correntes</h3>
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
              Receber meu Ritual de Libertação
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
                <CardTitle className="flex items-center gap-2 text-primary/90">Seu Ritual de Libertação</CardTitle>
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
                <h3 className="font-headline text-2xl text-primary">Caminho do Perdão Concluído!</h3>
                <p className="text-foreground/80">Você deu um passo corajoso em direção à sua liberdade emocional.</p>
                <Card className="text-left bg-card/30 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary/90">Próximos Passos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 mb-4">O perdão é uma prática diária. Para te apoiar, preparei um material com 3 exercícios para cultivar o perdão no dia a dia. Acesse abaixo:</p>
                        <div className="aspect-video w-full">
                           <iframe src="https://drive.google.com/file/d/11fnLWc_yAPTJw3xXspKCXjAiBH65ZDaZ/preview" className="w-full h-full" allow="autoplay"></iframe>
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
