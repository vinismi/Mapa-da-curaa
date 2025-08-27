
"use client";

import { useState } from "react";
import type { GenerateAffirmationsOutput } from "@/ai/flows/generate-affirmations";
import { useToast } from "@/hooks/use-toast";
import { paths } from "@/components/journey/spiritual-map";
import { generateAffirmations } from "@/ai/flows/generate-affirmations";
import dynamic from "next/dynamic";
import { Loader2, CheckCircle } from "lucide-react";

// Dynamic Imports for Code Splitting
const LoadingComponent = () => (
  <div className="flex items-center justify-center h-screen w-screen">
    <Loader2 className="w-12 h-12 animate-spin text-primary" />
  </div>
);

const WelcomeScreen = dynamic(() => import('@/components/journey/welcome-screen'), { loading: () => <LoadingComponent /> });
const SpiritualMap = dynamic(() => import('@/components/journey/spiritual-map'), { loading: () => <LoadingComponent /> });
const SessionContainer = dynamic(() => import('@/components/journey/session-container'), { loading: () => <LoadingComponent /> });
const ProsperitySession = dynamic(() => import('@/components/journey/sessions/prosperity-session'), { loading: () => <LoadingComponent /> });
const HealthSession = dynamic(() => import('@/components/journey/sessions/health-session'), { loading: () => <LoadingComponent /> });
const RelationshipsSession = dynamic(() => import('@/components/journey/sessions/relationships-session'), { loading: () => <LoadingComponent /> });
const WisdomSession = dynamic(() => import('@/components/journey/sessions/wisdom-session'), { loading: () => <LoadingComponent /> });
const CreativitySession = dynamic(() => import('@/components/journey/sessions/creativity-session'), { loading: () => <LoadingComponent /> });
const PurposeSession = dynamic(() => import('@/components/journey/sessions/purpose-session'), { loading: () => <LoadingComponent /> });
const InnerHealingSession = dynamic(() => import('@/components/journey/sessions/inner-healing-session'), { loading: () => <LoadingComponent /> });
const ForgivenessSession = dynamic(() => import('@/components/journey/sessions/forgiveness-session'), { loading: () => <LoadingComponent /> });
const ManifestationSession = dynamic(() => import('@/components/journey/sessions/manifestation-session'), { loading: () => <LoadingComponent /> });
const EmotionalFreedomSession = dynamic(() => import('@/components/journey/sessions/emotional-freedom-session'), { loading: () => <LoadingComponent /> });
const SelfLoveSession = dynamic(() => import('@/components/journey/sessions/self-love-session'), { loading: () => <LoadingComponent /> });
const GratitudeSession = dynamic(() => import('@/components/journey/sessions/gratitude-session'), { loading: () => <LoadingComponent /> });
const IntuitionSession = dynamic(() => import('@/components/journey/sessions/intuition-session'), { loading: () => <LoadingComponent /> });
const SacredBodySession = dynamic(() => import('@/components/journey/sessions/sacred-body-session'), { loading: () => <LoadingComponent /> });
const ReleaseSession = dynamic(() => import('@/components/journey/sessions/release-session'), { loading: () => <LoadingComponent /> });
const NatureConnectionSession = dynamic(() => import('@/components/journey/sessions/nature-connection-session'), { loading: () => <LoadingComponent /> });
const InnerPeaceSession = dynamic(() => import('@/components/journey/sessions/inner-peace-session'), { loading: () => <LoadingComponent /> });


export type JourneyStep =
  | "welcome"
  | "map"
  | "session-health"
  | "session-prosperity"
  | "session-relationships"
  | "session-wisdom"
  | "session-creativity"
  | "session-purpose"
  | "session-inner-healing"
  | "session-self-love"
  | "session-inner-peace"
  | "session-manifestation"
  | "session-forgiveness"
  | "session-emotional-freedom"
  | "session-gratitude"
  | "session-intuition"
  | "session-sacred-body"
  | "session-release"
  | "session-nature-connection";

export type Path = 
  | "Saúde Espiritual" 
  | "Prosperidade" 
  | "Relacionais" 
  | "Sabedoria Ancestral"
  | "Criatividade e Expressão"
  | "Propósito de Vida"
  | "Cura Interior"
  | "Amor Próprio"
  | "Paz Interior"
  | "Manifestação"
  | "Perdão"
  | "Liberdade Emocional"
  | "Gratidão"
  | "Intuição"
  | "Corpo Sagrado"
  | "Desapego"
  | "Conexão com a Natureza";
  
export type Message = {
    role: "user" | "model" | "loading";
    content: string | GenerateAffirmationsOutput;
}

const defaultInitialMessage: Message = {
    role: "model",
    content: {
        response: "Bem-vindo(a) ao seu espaço sagrado. Sou sua terapeuta virtual, um guia aqui para te ouvir com o coração aberto, sem julgamentos. O que você gostaria de compartilhar hoje? Pode ser uma dúvida, um medo, uma alegria, ou qualquer coisa que esteja em sua mente.",
        practical_exercise: "Para começar, respire fundo. Sinta o ar preenchendo seus pulmões e, ao soltar, libere qualquer tensão. Saiba que este é um lugar seguro. Estou aqui para você."
    }
};

export default function Home() {
  const [step, setStep] = useState<JourneyStep>("welcome");
  const [userName, setUserName] = useState("");
  const [path, setPath] = useState<Path | null>(null);
  const [completedPaths, setCompletedPaths] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([defaultInitialMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleStart = (name: string) => {
    setUserName(name);
    setStep("map");
  };

  const handleSelectPath = (selectedPath: Path) => {
     setPath(selectedPath);
     switch (selectedPath) {
      case "Saúde Espiritual":
        setStep("session-health");
        break;
      case "Prosperidade":
        setStep("session-prosperity");
        break;
      case "Relacionais":
        setStep("session-relationships");
        break;
      case "Sabedoria Ancestral":
        setStep("session-wisdom");
        break;
      case "Criatividade e Expressão":
        setStep("session-creativity");
        break;
      case "Propósito de Vida":
        setStep("session-purpose");
        break;
      case "Cura Interior":
        setStep("session-inner-healing");
        break;
      case "Amor Próprio":
        setStep("session-self-love");
        break;
      case "Paz Interior":
        setStep("session-inner-peace");
        break;
      case "Manifestação":
        setStep("session-manifestation");
        break;
      case "Perdão":
        setStep("session-forgiveness");
        break;
      case "Liberdade Emocional":
        setStep("session-emotional-freedom");
        break;
      case "Gratidão":
        setStep("session-gratitude");
        break;
      case "Intuição":
        setStep("session-intuition");
        break;
      case "Corpo Sagrado":
        setStep("session-sacred-body");
        break;
      case "Desapego":
        setStep("session-release");
        break;
      case "Conexão com a Natureza":
        setStep("session-nature-connection");
        break;
    }
  }
  
  async function handleMessageSubmit(messageContent: string) {
    setIsLoading(true);
    const userMessage: Message = { role: "user", content: messageContent };
    const currentMessages = [...messages, userMessage];
    setMessages([...currentMessages, {role: "loading", content: ""}]);

    try {
        const historyForAI = currentMessages.map(msg => {
            if (msg.role === 'model' && typeof msg.content === 'object') {
                const modelContent = msg.content as GenerateAffirmationsOutput;
                let contentString = modelContent.response;
                if (modelContent.practical_exercise) {
                    contentString += `\n\nExercise: ${modelContent.practical_exercise}`;
                }
                return { role: 'model', content: contentString };
            }
            if (msg.role === 'user') {
                 return { role: 'user', content: msg.content as string };
            }
            return null;
        }).filter(m => m !== null) as {role: 'user' | 'model', content: string}[];


      const response = await generateAffirmations({ 
          affirmations: messageContent,
          history: historyForAI
       });

       const aiMessage: Message = {role: "model", content: response};
       setMessages(prev => [...prev.filter(m => m.role !== 'loading'), aiMessage]);

    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao contatar o guia",
        description: "Houve um problema com sua conexão. Por favor, tente novamente.",
      });
      setMessages(prev => prev.filter(m => m.role !== 'loading' && m.role !== 'user' || (m.role === 'user' && m.content !== messageContent)));
    } finally {
      setIsLoading(false);
    }
  }


  const handleSessionComplete = () => {
    let updatedCompletedPaths = completedPaths;
    if (path && !completedPaths.includes(path)) {
      updatedCompletedPaths = [...completedPaths, path];
      setCompletedPaths(updatedCompletedPaths);
    }
    
    if (updatedCompletedPaths.length === paths.length) {
       toast({
        title: (
          <div className="flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-500" />
            <span className="font-headline text-lg">Jornada Completa!</span>
          </div>
        ),
        description: `Parabéns, ${userName}! Você percorreu todos os caminhos do Mapa da Cura. Que esta jornada continue a ecoar em sua vida.`,
        duration: 8000,
      });
    }
    
    setStep("map");
  };
  
  const renderContent = () => {
    if (step === 'map') {
        return <SpiritualMap onSelectPath={handleSelectPath} userName={userName} completedPaths={completedPaths} />;
    }

    let content;
    switch (step) {
      case "welcome":
        content = <WelcomeScreen onStart={handleStart} />;
        break;
      case "session-health":
        content = <SessionContainer title="Saúde Espiritual" onComplete={handleSessionComplete}><HealthSession /></SessionContainer>;
        break;
      case "session-prosperity":
        content = <SessionContainer title="Prosperidade" onComplete={handleSessionComplete}><ProsperitySession messages={messages} onSubmit={handleMessageSubmit} isLoading={isLoading} /></SessionContainer>;
        break;
      case "session-relationships":
        content = <SessionContainer title="Relacionais" onComplete={handleSessionComplete}><RelationshipsSession /></SessionContainer>;
        break;
      case "session-wisdom":
        content = <SessionContainer title="Sabedoria Ancestral" onComplete={handleSessionComplete}><WisdomSession /></SessionContainer>;
        break;
       case "session-creativity":
        content = <SessionContainer title="Criatividade e Expressão" onComplete={handleSessionComplete}><CreativitySession /></SessionContainer>;
        break;
      case "session-purpose":
        content = <SessionContainer title="Propósito de Vida" onComplete={handleSessionComplete}><PurposeSession /></SessionContainer>;
        break;
      case "session-inner-healing":
        content = <SessionContainer title="Cura Interior" onComplete={handleSessionComplete}><InnerHealingSession /></SessionContainer>;
        break;
      case "session-self-love":
        content = <SessionContainer title="Amor Próprio" onComplete={handleSessionComplete}><SelfLoveSession /></SessionContainer>;
        break;
      case "session-inner-peace":
        content = <SessionContainer title="Paz Interior" onComplete={handleSessionComplete}><InnerPeaceSession /></SessionContainer>;
        break;
      case "session-manifestation":
        content = <SessionContainer title="Manifestação" onComplete={handleSessionComplete}><ManifestationSession /></SessionContainer>;
        break;
      case "session-forgiveness":
        content = <SessionContainer title="Perdão" onComplete={handleSessionComplete}><ForgivenessSession /></SessionContainer>;
        break;
      case "session-emotional-freedom":
        content = <SessionContainer title="Liberdade Emocional" onComplete={handleSessionComplete}><EmotionalFreedomSession /></SessionContainer>;
        break;
      case "session-gratitude":
        content = <SessionContainer title="Gratidão" onComplete={handleSessionComplete}><GratitudeSession /></SessionContainer>;
        break;
      case "session-intuition":
        content = <SessionContainer title="Intuição" onComplete={handleSessionComplete}><IntuitionSession /></SessionContainer>;
        break;
      case "session-sacred-body":
        content = <SessionContainer title="Corpo Sagrado" onComplete={handleSessionComplete}><SacredBodySession /></SessionContainer>;
        break;
      case "session-release":
        content = <SessionContainer title="Desapego" onComplete={handleSessionComplete}><ReleaseSession /></SessionContainer>;
        break;
      case "session-nature-connection":
        content = <SessionContainer title="Conexão com a Natureza" onComplete={handleSessionComplete}><NatureConnectionSession /></SessionContainer>;
        break;
      default:
        content = <WelcomeScreen onStart={handleStart} />;
        break;
    }
    
    return (
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center min-h-screen p-4">
            {content}
        </div>
    );
  };
  
  return (
    <main className="w-full bg-background text-foreground overflow-hidden map-background">
      {renderContent()}
    </main>
  );
}
