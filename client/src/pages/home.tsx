import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, BookOpen, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Abstract decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-30 pointer-events-none">
         <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
         <div className="absolute top-1/2 -left-24 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container max-w-4xl px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-medium mb-8 border border-primary/10">
            <Sparkles className="w-4 h-4" />
            <span>The Complete Prayer Guide</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight leading-tight text-primary">
            Sallu Kama <br/>
            <span className="text-foreground italic font-serif font-normal">Ra’aytumoonee Usalli</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-serif leading-relaxed">
            "Pray as you have seen me pray." <br/>
            Master your Salah with a personalized learning path based on your Madhhab and Role.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2">
              Learn More
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
        >
          <div className="p-6 rounded-2xl bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">4 Madhhabs</h3>
            <p className="text-muted-foreground">Comprehensive rulings for Hanafi, Shafi'i, Maliki, and Hanbali schools.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm">
             <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center mb-4 text-accent">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">Imam & Ma'mum</h3>
            <p className="text-muted-foreground">Tailored instructions whether you are leading the prayer or following.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm">
             <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 text-blue-600">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">Fiqh Assistant</h3>
            <p className="text-muted-foreground">An intelligent companion to answer your questions and clarify doubts.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
