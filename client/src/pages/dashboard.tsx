import { useEffect, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { useAppStore } from "@/lib/store";
import { getLearningPath } from "@/lib/content";
import { Layout } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { translations } from "@/lib/i18n";

export default function Dashboard() {
  const { madhhab, role, hasOnboarded, completedLessons, language } = useAppStore();
  const [, setLocation] = useLocation();
  
  const t = translations[language];

  useEffect(() => {
    if (!hasOnboarded) {
      setLocation('/onboarding');
    }
  }, [hasOnboarded, setLocation]);

  const path = useMemo(() => {
    if (madhhab && role) {
      return getLearningPath(madhhab, role);
    }
    return null;
  }, [madhhab, role]);

  if (!path) return null;

  // Calculate progress
  const allLessons = path.modules.flatMap(m => m.lessons);
  const totalLessons = allLessons.length;
  const completedCount = completedLessons.length;
  const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Find next lesson
  const nextLesson = allLessons.find(l => !completedLessons.includes(l.id));

  const displayTitle = language === 'ar' ? (path.titleAr || path.title) : path.title;
  const displayDesc = language === 'ar' ? (path.descriptionAr || path.description) : path.description;

  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl bg-primary text-primary-foreground overflow-hidden p-8 md:p-12 shadow-xl">
           <div className={`absolute top-0 ${language === 'ar' ? 'left-0 -translate-x-1/4' : 'right-0 translate-x-1/4'} w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2`} />
           
           <div className="relative z-10">
             <p className="text-primary-foreground/80 font-medium mb-2">{t.dashboard.welcome}</p>
             <h1 className="text-3xl md:text-5xl font-display font-bold mb-6">
               {t.dashboard.journeyTitle}
             </h1>
             
             <div className="flex items-center gap-4 mb-8">
               <div className="flex-1 max-w-xs">
                 <div className="flex justify-between text-sm mb-2">
                   <span>{t.dashboard.progress}</span>
                   <span className="font-mono">{progressPercentage}%</span>
                 </div>
                 <Progress value={progressPercentage} className="h-2 bg-primary-foreground/20" />
               </div>
             </div>

             {nextLesson ? (
               <Link href={`/lesson/${nextLesson.id}`}>
                 <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-semibold shadow-lg shadow-black/10">
                   <PlayCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                   {t.dashboard.continue}: {language === 'ar' ? (nextLesson.titleAr || nextLesson.title) : nextLesson.title}
                 </Button>
               </Link>
             ) : (
               <div className="inline-flex items-center bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                 <CheckCircle2 className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                 {t.dashboard.completed}
               </div>
             )}
           </div>
        </div>

        {/* Modules */}
        <div className="grid grid-cols-1 gap-6">
          <h2 className="text-2xl font-display font-bold text-primary">{t.dashboard.curriculum}</h2>
          
          {path.modules.map((module, modIndex) => (
            <Card key={module.id} className="border-none shadow-sm bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardHeader className="bg-sidebar/50 border-b pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                      {t.dashboard.module} {modIndex + 1}
                    </p>
                    <CardTitle className="font-display text-xl">
                      {language === 'ar' ? (module.titleAr || module.title) : module.title}
                    </CardTitle>
                  </div>
                </div>
                <CardDescription className="mt-1">
                  {language === 'ar' ? (module.descriptionAr || module.description) : module.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {module.lessons.map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    return (
                      <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                        <div className={`p-4 md:p-6 flex items-center gap-4 transition-colors hover:bg-sidebar/30 cursor-pointer group ${isCompleted ? 'opacity-70 hover:opacity-100' : ''}`}>
                          <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center border-2 ${
                            isCompleted 
                              ? 'bg-green-100 border-green-500 text-green-600' 
                              : 'border-muted-foreground/30 text-muted-foreground'
                          }`}>
                            {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className={`font-semibold ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground group-hover:text-primary'}`}>
                                {language === 'ar' ? (lesson.titleAr || lesson.title) : lesson.title}
                              </h4>
                              {lesson.arabicTerm && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/5 text-primary font-medium font-display">
                                  {lesson.arabicTerm}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {language === 'ar' ? (lesson.descriptionAr || lesson.description) : lesson.description}
                            </p>
                          </div>
                          
                          <div className="text-right text-xs text-muted-foreground font-mono hidden sm:block">
                            {lesson.durationMinutes} {t.dashboard.min}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
