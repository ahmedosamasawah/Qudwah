import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useAppStore } from "@/lib/store";
import { getLearningPath } from "@/lib/content";
import { Layout } from "@/components/layout";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CheckCircle, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { translations } from "@/lib/i18n";

export default function LessonView() {
  const [, params] = useRoute("/lesson/:id");
  const { madhhab, role, markLessonComplete, completedLessons, language } = useAppStore();
  const [, setLocation] = useLocation();
  
  const t = translations[language];
  const path = madhhab && role ? getLearningPath(madhhab, role) : null;
  const allLessons = path?.modules.flatMap(m => m.lessons) || [];
  const lessonIndex = allLessons.findIndex(l => l.id === params?.id);
  const lesson = allLessons[lessonIndex];
  
  const nextLesson = allLessons[lessonIndex + 1];
  const prevLesson = allLessons[lessonIndex - 1];

  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (lesson && completedLessons.includes(lesson.id)) {
      setIsCompleted(true);
    } else {
      setIsCompleted(false);
    }
  }, [lesson, completedLessons]);

  if (!path || !lesson) return <div>Lesson not found</div>;

  const handleComplete = () => {
    markLessonComplete(lesson.id);
    setIsCompleted(true);
    if (nextLesson) {
      setLocation(`/lesson/${nextLesson.id}`);
    } else {
      setLocation('/dashboard');
    }
  };

  const content = language === 'ar' ? (lesson.contentAr || lesson.content) : lesson.content;
  const title = language === 'ar' ? (lesson.titleAr || lesson.title) : lesson.title;
  const description = language === 'ar' ? (lesson.descriptionAr || lesson.description) : lesson.description;
  
  const fiqhNote = lesson.fiqhNotes && lesson.fiqhNotes[madhhab!] 
    ? (language === 'ar' && lesson.fiqhNotesAr?.[madhhab!] ? lesson.fiqhNotesAr[madhhab!] : lesson.fiqhNotes[madhhab!])
    : null;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto pb-20">
        <div className="mb-8">
          <Button variant="ghost" className="pl-0 hover:pl-2 transition-all" onClick={() => setLocation('/dashboard')}>
            {language === 'ar' ? <ChevronRight className="ml-2 h-4 w-4" /> : <ChevronLeft className="mr-2 h-4 w-4" />}
            {t.lesson.back}
          </Button>
        </div>

        <div className="space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                {t.lesson.lesson} {lessonIndex + 1} {t.lesson.of} {allLessons.length}
              </span>
              {lesson.arabicTerm && (
                <span className="px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-display font-bold">
                  {lesson.arabicTerm}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">{title}</h1>
            <p className="text-xl text-muted-foreground font-serif italic leading-relaxed">{description}</p>
          </div>

          {/* Content */}
          <div className="prose prose-lg prose-stone max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border">
             <Markdown content={content} />
          </div>

          {/* Fiqh Notes (Contextual) */}
          {fiqhNote && (
            <Alert className="bg-blue-50 border-blue-200">
              <Info className="h-4 w-4 text-blue-600" />
              <AlertTitle className="text-blue-800 font-bold">{t.lesson.madhhabNote}: {madhhab}</AlertTitle>
              <AlertDescription className="text-blue-700">
                {fiqhNote}
              </AlertDescription>
            </Alert>
          )}

          {/* Navigation Footer */}
          <div className="fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur border-t p-4 z-30 lg:static lg:bg-transparent lg:border-0 lg:p-0 lg:mt-12">
            <div className="container max-w-3xl mx-auto flex items-center justify-between gap-4">
              <div className="hidden md:block">
                {prevLesson && (
                  <Button variant="ghost" onClick={() => setLocation(`/lesson/${prevLesson.id}`)}>
                    {language === 'ar' ? <ChevronRight className="ml-2 h-4 w-4" /> : <ChevronLeft className="mr-2 h-4 w-4" />}
                    {t.lesson.previous}
                  </Button>
                )}
              </div>

              <Button 
                size="lg" 
                className={`flex-1 md:flex-none min-w-[200px] rounded-full ${isCompleted ? 'bg-green-600 hover:bg-green-700' : ''}`}
                onClick={handleComplete}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t.lesson.completed}
                  </>
                ) : (
                  <>
                    {t.lesson.markComplete}
                    {language === 'ar' ? <ChevronLeft className="mr-2 h-5 w-5" /> : <ChevronRight className="ml-2 h-5 w-5" />}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
