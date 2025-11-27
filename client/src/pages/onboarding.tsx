import { useState } from "react";
import { useLocation } from "wouter";
import { useAppStore } from "@/lib/store";
import { Madhhab, Role } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Onboarding() {
  const [step, setStep] = useState<1 | 2>(1);
  const { setMadhhab, setRole, completeOnboarding } = useAppStore();
  const [, setLocation] = useLocation();
  
  const [selectedMadhhab, setSelectedLocalMadhhab] = useState<Madhhab | null>(null);
  const [selectedRole, setSelectedLocalRole] = useState<Role | null>(null);

  const madhhabs: { id: Madhhab; title: string; desc: string }[] = [
    { id: 'hanafi', title: 'Hanafi', desc: 'Prevalent in South Asia, Turkey, and Central Asia.' },
    { id: 'shafii', title: 'Shafi\'i', desc: 'Prevalent in East Africa, Southeast Asia, and parts of the Middle East.' },
    { id: 'maliki', title: 'Maliki', desc: 'Prevalent in North and West Africa.' },
    { id: 'hanbali', title: 'Hanbali', desc: 'Prevalent in the Arabian Peninsula.' },
  ];

  const handleFinish = () => {
    if (selectedMadhhab && selectedRole) {
      setMadhhab(selectedMadhhab);
      setRole(selectedRole);
      completeOnboarding();
      setLocation('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-texture">
      <div className="max-w-2xl w-full">
        <div className="mb-8 text-center">
           <div className="inline-block h-2 w-24 bg-gray-200 rounded-full mb-8 overflow-hidden">
             <motion.div 
               className="h-full bg-primary" 
               initial={{ width: "0%" }}
               animate={{ width: step === 1 ? "50%" : "100%" }}
             />
           </div>
           <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
             {step === 1 ? "Select your Madhhab" : "Select your Role"}
           </h1>
           <p className="text-muted-foreground font-serif">
             {step === 1 
               ? "Choose the school of jurisprudence you follow." 
               : "Are you learning to lead the prayer or follow the Imam?"}
           </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {madhhabs.map((m) => (
                <Card 
                  key={m.id}
                  className={`p-6 cursor-pointer transition-all hover:scale-[1.02] border-2 relative overflow-hidden ${selectedMadhhab === m.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}
                  onClick={() => setSelectedLocalMadhhab(m.id)}
                >
                  {selectedMadhhab === m.id && (
                    <div className="absolute top-3 right-3 text-primary bg-white rounded-full p-1 shadow-sm">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                  <h3 className="font-display text-xl font-bold mb-2">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </Card>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 gap-4"
            >
              <Card 
                className={`p-8 cursor-pointer transition-all hover:scale-[1.02] border-2 relative flex items-center gap-6 ${selectedRole === 'imam' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}
                onClick={() => setSelectedLocalRole('imam')}
              >
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl shrink-0">
                  🎤
                </div>
                <div>
                   <h3 className="font-display text-xl font-bold mb-1">Imam</h3>
                   <p className="text-sm text-muted-foreground">I want to learn how to lead others in prayer.</p>
                </div>
                {selectedRole === 'imam' && <Check className="ml-auto text-primary h-6 w-6" />}
              </Card>

              <Card 
                className={`p-8 cursor-pointer transition-all hover:scale-[1.02] border-2 relative flex items-center gap-6 ${selectedRole === 'mamum' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}
                onClick={() => setSelectedLocalRole('mamum')}
              >
                 <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-2xl shrink-0">
                  👥
                </div>
                <div>
                   <h3 className="font-display text-xl font-bold mb-1">Ma'mum</h3>
                   <p className="text-sm text-muted-foreground">I want to learn how to follow the Imam correctly.</p>
                </div>
                {selectedRole === 'mamum' && <Check className="ml-auto text-primary h-6 w-6" />}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-end">
          <Button 
            size="lg" 
            className="rounded-full px-8"
            disabled={step === 1 ? !selectedMadhhab : !selectedRole}
            onClick={() => {
              if (step === 1) setStep(2);
              else handleFinish();
            }}
          >
            {step === 1 ? "Next Step" : "Start Journey"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
