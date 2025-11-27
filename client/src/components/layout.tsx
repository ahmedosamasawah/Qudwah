import { Link, useLocation } from "wouter";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Moon, Home, BookOpen, MessageCircle, Menu, Settings, Languages } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { translations } from "@/lib/i18n";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { madhhab, role, resetProgress, language, toggleLanguage } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  
  const t = translations[language];

  const navItems = [
    { href: "/dashboard", label: t.nav.journey, icon: Home },
    { href: "/learn", label: t.nav.lessons, icon: BookOpen },
    { href: "/assistant", label: t.nav.assistant, icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md lg:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <div className="h-4 w-4 rounded-full border-2 border-white/50" />
            </div>
            <span className="font-display font-bold text-xl">{t.appTitle}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLanguage}
              className="hidden sm:flex gap-2 text-muted-foreground hover:text-primary"
            >
              <Languages className="h-4 w-4" />
              <span className="font-bold text-xs">{language === 'ar' ? 'English' : 'العربية'}</span>
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={language === 'ar' ? 'right' : 'left'} className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <Button
                        variant={location === item.href ? "secondary" : "ghost"}
                        className="w-full justify-start gap-3 text-lg font-serif"
                        onClick={() => setIsOpen(false)}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Button>
                    </Link>
                  ))}
                  
                  <div className="py-4">
                     <Button 
                        variant="outline" 
                        className="w-full justify-between"
                        onClick={toggleLanguage}
                      >
                        <span className="flex items-center gap-2">
                          <Languages className="h-4 w-4" />
                          {t.common.language}
                        </span>
                        <span className="font-bold text-primary">{language === 'ar' ? t.common.en : t.common.ar}</span>
                      </Button>
                  </div>

                  <div className="mt-auto pt-8 border-t">
                  <div className="px-4 py-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{t.common.path}</p>
                    <p className="font-medium capitalize text-primary">{madhhab} · {role}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => {
                      resetProgress();
                      setIsOpen(false);
                    }}
                  >
                    <Settings className="h-5 w-5" />
                    {t.common.reset}
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden h-screen w-64 flex-col border-r bg-sidebar lg:flex sticky top-0">
          <div className="flex h-16 items-center px-6 border-b">
             <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center mr-3">
              <div className="h-4 w-4 rounded-full border-2 border-white/50" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">{t.appTitle}</span>
          </div>
          <nav className="flex-1 space-y-2 p-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  className={`w-full justify-start gap-3 ${location === item.href ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm' : ''}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t bg-sidebar/50">
             <div className="rounded-lg border bg-background p-4 shadow-sm mb-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{t.common.path}</p>
                <p className="font-display text-lg capitalize text-primary">{madhhab}</p>
                <p className="text-sm text-muted-foreground capitalize">{role}</p>
             </div>
             
             <Button 
                variant="outline" 
                size="sm" 
                className="w-full mb-2 justify-between"
                onClick={toggleLanguage}
              >
                <span className="flex items-center gap-2 text-xs">
                  <Languages className="h-3 w-3" />
                  {t.common.language}
                </span>
                <span className="font-bold text-xs text-primary">{language === 'ar' ? t.common.en : t.common.ar}</span>
              </Button>

             <Button 
                variant="ghost" 
                size="sm" 
                className="w-full text-muted-foreground hover:text-destructive transition-colors"
                onClick={resetProgress}
              >
                {t.common.reset}
              </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-4rem)] lg:min-h-screen bg-texture">
          <div className="container mx-auto max-w-5xl p-4 md:p-8 lg:py-12 animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
