"use client";

import { useState } from "react";
import WelcomeScreen from "@/components/journey/welcome-screen";
import SpiritualMap from "@/components/journey/spiritual-map";
import SessionContainer from "@/components/journey/session-container";
import ProsperitySession from "@/components/journey/sessions/prosperity-session";
import HealthSession from "@/components/journey/sessions/health-session";
import RelationshipsSession from "@/components/journey/sessions/relationships-session";
import WisdomSession from "@/components/journey/sessions/wisdom-session";
import EbookScreen from "@/components/journey/ebook-screen";
import OfferScreen from "@/components/journey/offer-screen";
import ConfirmationScreen from "@/components/journey/confirmation-screen";

export type JourneyStep =
  | "welcome"
  | "map"
  | "session-health"
  | "session-prosperity"
  | "session-relationships"
  | "session-wisdom"
  | "ebook"
  | "offer"
  | "confirmation";

export type Path = "Saúde Espiritual" | "Prosperidade" | "Relacionais" | "Sabedoria Ancestral";

export default function Home() {
  const [step, setStep] = useState<JourneyStep>("welcome");
  const [userName, setUserName] = useState("");
  const [path, setPath] = useState<Path | null>(null);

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
    }
  };
  
  const handleSessionComplete = () => {
    setStep("ebook");
  };

  const handleEbookComplete = () => {
    setStep("offer");
  };
  
  const handlePurchase = () => {
    setStep("confirmation");
  };

  const handleRestart = () => {
    setStep("welcome");
    setUserName("");
    setPath(null);
  };

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <WelcomeScreen onStart={handleStart} />;
      case "map":
        return <SpiritualMap onSelectPath={handleSelectPath} userName={userName} />;
      case "session-health":
        return <SessionContainer title="Saúde Espiritual" onComplete={handleSessionComplete}><HealthSession /></SessionContainer>;
      case "session-prosperity":
        return <SessionContainer title="Prosperidade" onComplete={handleSessionComplete}><ProsperitySession /></SessionContainer>;
      case "session-relationships":
        return <SessionContainer title="Relacionais" onComplete={handleSessionComplete}><RelationshipsSession /></SessionContainer>;
      case "session-wisdom":
        return <SessionContainer title="Sabedoria Ancestral" onComplete={handleSessionComplete}><WisdomSession /></SessionContainer>;
      case "ebook":
        return <EbookScreen path={path} onComplete={handleEbookComplete} />;
      case "offer":
        return <OfferScreen userName={userName} onPurchase={handlePurchase} />;
      case "confirmation":
        return <ConfirmationScreen onRestart={handleRestart} />;
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  const isMapStep = step === 'map';

  return (
    <main className="relative min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      {!isMapStep && (
        <>
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-background via-purple-100 to-rose-100 dark:from-slate-950 dark:via-purple-950/30 dark:to-rose-950/20" />
          <div className="absolute top-0 left-0 w-full h-full z-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(153,102,204,0.3),rgba(255,255,255,0))]"></div>
        </>
      )}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {renderStep()}
      </div>
    </main>
  );
}
