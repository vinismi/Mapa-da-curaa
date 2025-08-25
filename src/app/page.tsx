
"use client";

import { useState, useEffect } from "react";
import WelcomeScreen from "@/components/journey/welcome-screen";
import SpiritualMap from "@/components/journey/spiritual-map";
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
import { paths } from "@/components/journey/spiritual-map";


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
  | "Terapeuta Virtual" 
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
      case "Terapeuta Virtual":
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

  const renderContent = () => {
    if (step === 'map') {
        return <SpiritualMap onSelectPath={handleSelectPath} userName={userName} completedPaths={completedPaths} />;
    }

    let content;
    switch (step) {
      case "welcome":
        content = <WelcomeScreen onStart={handleStart} />;
        break;
      case "bonus":
        content = <BonusScreen onContinue={handleBonusComplete} />;
        break;
      case "session-health":
        content = <SessionContainer title="Saúde Espiritual" onComplete={handleSessionComplete}><HealthSession /></SessionContainer>;
        break;
      case "session-prosperity":
        content = <SessionContainer title="Terapeuta Virtual" onComplete={handleSessionComplete}><ProsperitySession /></SessionContainer>;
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
