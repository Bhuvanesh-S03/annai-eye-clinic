"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

type Condition = "healthy" | "cataract" | "glaucoma" | "astigmatism" | "myopia";

const conditions = [
  {
    id: "healthy",
    title: "Normal Vision",
    desc: "Clear and crisp vision. This is how the world should look.",
  },
  {
    id: "cataract",
    title: "Cataract",
    desc: "Colors fade, and everything looks cloudy or slightly yellow.",
  },
  {
    id: "glaucoma",
    title: "Glaucoma",
    desc: "Loss of side vision, making it feel like you are looking through a tunnel.",
  },
  {
    id: "astigmatism",
    title: "Astigmatism",
    desc: "Vision becomes stretched or slightly doubled, causing eye strain.",
  },
  {
    id: "myopia",
    title: "Short-Sightedness",
    desc: "Close objects are clear, but things far away become very blurry.",
  },
];

export default function VisionSimulator() {
  const [activeCondition, setActiveCondition] = useState<Condition>("healthy");
  const [isRestored, setIsRestored] = useState(false);

  const currentCondition = isRestored ? "healthy" : activeCondition;

  const getSimStyle = () => {
    switch (currentCondition) {
      case "cataract":
        return { filter: "blur(4px) sepia(0.6) contrast(0.8) brightness(0.85)" };
      case "glaucoma":
        return { 
          filter: "blur(1px)", 
          maskImage: "radial-gradient(circle at center, black 30%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 30%, transparent 60%)"
        };
      case "astigmatism":
        return { filter: "blur(2px) drop-shadow(4px 0px 2px rgba(0,0,0,0.5))" };
      case "myopia":
        return { filter: "blur(8px)" };
      default:
        return { filter: "none" };
    }
  };

  return (
    <section className="relative bg-white py-24" id="vision-simulator">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-accent-primary">Interactive education</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#0b1f33] md:text-5xl">
            See symptoms before they become serious.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-clinic-text-muted">
            Select an eye condition below to see how it affects your vision. If your vision looks like this, it is time to visit us.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12">
          
          {/* Controls List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {conditions.map((c) => {
              const isActive = activeCondition === c.id;
              return (
                <div 
                  key={c.id}
                  onClick={() => {
                    setActiveCondition(c.id as Condition);
                    setIsRestored(false);
                  }}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-6 transition-all duration-300",
                    isActive 
                      ? "border-teal-200 bg-teal-50 shadow-sm" 
                      : "border-slate-200 bg-white hover:border-teal-200"
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={cn(
                      "text-lg font-bold tracking-tight",
                      isActive ? "text-accent-primary" : "text-[#0b1f33]"
                    )}>
                      {c.title}
                    </span>
                    <div className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                      isActive ? "border-accent-primary" : "border-slate-300"
                    )}>
                      {isActive && <div className="h-2 w-2 rounded-full bg-accent-primary" />}
                    </div>
                  </div>
                  {isActive && (
                    <p className="mt-3 text-sm leading-7 text-clinic-text-muted">
                      {c.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Simulator Viewer */}
          <div className="lg:col-span-7">
            <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-[#f7fbfb] p-8 shadow-[0_28px_80px_rgba(16,42,67,0.10)] md:aspect-[4/3]">
              
              {/* Eye Chart */}
              <div 
                className="flex h-full w-full select-none flex-col items-center justify-between font-sans text-[#0b1f33] transition-all duration-700"
                style={getSimStyle()}
              >
                <div className="text-[90px] md:text-[120px] leading-none font-medium">E</div>
                <div className="text-[50px] md:text-[65px] leading-none font-medium tracking-[0.5em] ml-[0.5em]">F P</div>
                <div className="text-[35px] md:text-[45px] leading-none font-medium tracking-[0.6em] ml-[0.6em]">T O Z</div>
                <div className="text-[25px] md:text-[30px] leading-none font-medium tracking-[0.7em] ml-[0.7em]">L P E D</div>
                <div className="text-[18px] md:text-[22px] leading-none font-medium tracking-[0.8em] ml-[0.8em]">P E C F D</div>
                <div className="text-[14px] md:text-[16px] leading-none font-medium tracking-[0.9em] ml-[0.9em]">E D F C Z P</div>
                <div className="text-[10px] md:text-[12px] leading-none font-medium tracking-[1em] ml-[1em]">F E L O P Z D</div>
              </div>

              {/* Viewer Footer */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white/95 px-6 py-4 shadow-sm backdrop-blur-sm">
                <span className="text-[13px] font-semibold text-clinic-text-muted">
                  {isRestored ? "Normal Vision" : conditions.find(c => c.id === activeCondition)?.title}
                </span>
                
                {activeCondition !== "healthy" && (
                  <button
                    onClick={() => setIsRestored(!isRestored)}
                    className="flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-[13px] font-bold text-accent-primary transition-colors hover:bg-teal-100"
                  >
                    <RotateCcw className="w-3 h-3" />
                    {isRestored ? "Show Condition" : "Restore clarity"}
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
