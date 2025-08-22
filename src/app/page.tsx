
"use client";

import { useState, useEffect } from "react";
import WelcomeScreen from "@/components/journey/welcome-screen";
import SpiritualMap, { paths } from "@/components/journey/spiritual-map";
import SessionContainer from "@/components/journey/session-container";
import ProsperitySession from "@/components/journey/sessions/prosperity-session";
import HealthSession from "@/components/journey/sessions/health-session";
import RelationshipsSession from "@/components/journey/sessions/relationships-session";
import WisdomSession from "@/components/journey/sessions/wisdom-session";
import BonusScreen from "@/components/journey/bonus-screen";
import InnerPeaceSession from "@/components/journey/sessions/inner-peace-session";
import PurposeSession from "@/components/journey/sessions/purpose-session";
import CreativitySession from "@/components/journey/sessions/creativity-session";
import InnerHealingSession from "@/components/journey/sessions/inner-healing-session";
import ForgivenessSession from "@/components/journey/sessions/forgiveness-session";
import ManifestationSession from "@/components/journey/sessions/manifestation-session";
import EmotionalFreedomSession from "@/components/journey/sessions/emotional-freedom-session";
import SelfLoveSession from "@/components/journey/sessions/self-love-session";
import GratitudeSession from "@/components/journey/sessions/gratitude-session";
import IntuitionSession from "@/components/journey/sessions/intuition-session";
import SacredBodySession from "@/components/journey/sessions/sacred-body-session";
import ReleaseSession from "@/components/journey/sessions/release-session";
import NatureConnectionSession from "@/components/journey/sessions/nature-connection-session";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export type JourneyStep =
  | "welcome"
  | "map"
  | "bonus"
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

export default function Home() {
  const [step, setStep] = useState<JourneyStep>("welcome");
  const [userName, setUserName] = useState("");
  const [path, setPath] = useState<Path | null>(null);
  const [completedPaths, setCompletedPaths] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load progress from localStorage on initial render
  useEffect(() => {
    try {
      const savedName = localStorage.getItem("userName");
      const savedStep = localStorage.getItem("journeyStep") as JourneyStep;
      const savedCompletedPaths = localStorage.getItem("completedPaths");

      if (savedName && savedStep) {
        setUserName(savedName);
        setStep(savedStep);
      }
      
      if (savedCompletedPaths) {
        setCompletedPaths(JSON.parse(savedCompletedPaths));
      }
    } catch (error) {
        console.error("Failed to load from localStorage", error);
    } finally {
        setIsLoading(false);
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (isLoading) return; // Don't save initial state until it's loaded
    try {
        if (userName) localStorage.setItem("userName", userName);
        localStorage.setItem("journeyStep", step);
        localStorage.setItem("completedPaths", JSON.stringify(completedPaths));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  }, [userName, step, completedPaths, isLoading]);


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

  const handleSessionComplete = () => {
    let updatedCompletedPaths = completedPaths;
    if (path && !completedPaths.includes(path)) {
      updatedCompletedPaths = [...completedPaths, path];
      setCompletedPaths(updatedCompletedPaths);
    }
    
    // Check if all paths have been completed
    if (updatedCompletedPaths.length === paths.length) {
      setStep("bonus");
    } else {
      setStep("map");
    }
  };
  
  const handleBonusComplete = () => {
    setStep("map"); 
  }
  
  if (isLoading) {
    return (
        <div className="w-full h-screen flex flex-col items-center justify-center bg-background map-background">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="mt-4 text-muted-foreground">Carregando sua jornada...</p>
        </div>
    )
  }

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <WelcomeScreen onStart={handleStart} />;
      case "map":
        return <SpiritualMap onSelectPath={handleSelectPath} userName={userName} completedPaths={completedPaths} />;
      case "bonus":
        return <BonusScreen onContinue={handleBonusComplete} />;
      case "session-health":
        return <SessionContainer title="Saúde Espiritual" onComplete={handleSessionComplete}><HealthSession /></SessionContainer>;
      case "session-prosperity":
        return <SessionContainer title="Prosperidade" onComplete={handleSessionComplete}><ProsperitySession /></SessionContainer>;
      case "session-relationships":
        return <SessionContainer title="Relacionais" onComplete={handleSessionComplete}><RelationshipsSession /></SessionContainer>;
      case "session-wisdom":
        return <SessionContainer title="Sabedoria Ancestral" onComplete={handleSessionComplete}><WisdomSession /></SessionContainer>;
       case "session-creativity":
        return <SessionContainer title="Criatividade e Expressão" onComplete={handleSessionComplete}><CreativitySession /></SessionContainer>;
      case "session-purpose":
        return <SessionContainer title="Propósito de Vida" onComplete={handleSessionComplete}><PurposeSession /></SessionContainer>;
      case "session-inner-healing":
        return <SessionContainer title="Cura Interior" onComplete={handleSessionComplete}><InnerHealingSession /></SessionContainer>;
      case "session-self-love":
        return <SessionContainer title="Amor Próprio" onComplete={handleSessionComplete}><SelfLoveSession /></SessionContainer>;
      case "session-inner-peace":
        return <SessionContainer title="Paz Interior" onComplete={handleSessionComplete}><InnerPeaceSession /></SessionContainer>;
      case "session-manifestation":
        return <SessionContainer title="Manifestação" onComplete={handleSessionComplete}><ManifestationSession /></SessionContainer>;
      case "session-forgiveness":
        return <SessionContainer title="Perdão" onComplete={handleSessionComplete}><ForgivenessSession /></SessionContainer>;
      case "session-emotional-freedom":
        return <SessionContainer title="Liberdade Emocional" onComplete={handleSessionComplete}><EmotionalFreedomSession /></SessionContainer>;
      case "session-gratitude":
        return <SessionContainer title="Gratidão" onComplete={handleSessionComplete}><GratitudeSession /></SessionContainer>;
      case "session-intuition":
        return <SessionContainer title="Intuição" onComplete={handleSessionComplete}><IntuitionSession /></SessionContainer>;
      case "session-sacred-body":
        return <SessionContainer title="Corpo Sagrado" onComplete={handleSessionComplete}><SacredBodySession /></SessionContainer>;
      case "session-release":
        return <SessionContainer title="Desapego" onComplete={handleSessionComplete}><ReleaseSession /></SessionContainer>;
      case "session-nature-connection":
        return <SessionContainer title="Conexão com a Natureza" onComplete={handleSessionComplete}><NatureConnectionSession /></SessionContainer>;
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };
  
  const isMapStep = step === 'map';

  return (
    <main className={cn(
      "w-full bg-background text-foreground overflow-hidden",
       "map-background"
    )}>
      <div className={cn(
        "relative z-10 w-full h-full", 
        !isMapStep ? "flex flex-col items-center justify-center min-h-screen p-4" : "",
        step === 'welcome' && "min-h-screen flex flex-col items-center justify-center"
      )}>
        {renderStep()}
      </div>
    </main>
  );
}

    