import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Send, Bot, User } from "lucide-react";
import { motion } from "framer-motion";
import { Markdown } from "@/components/markdown";

interface Message {
  id: number;
  role: 'user' | 'assistant';
  text: string;
}

export default function Assistant() {
  const { madhhab, role } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text: `As-salamu alaykum. I am your Fiqh Assistant. I see you are following the **${madhhab}** school as a **${role}**. How can I help you with your prayer today?`
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simple heuristic response logic for MVP
    setTimeout(() => {
      let responseText = "I'm not sure about that specific detail. It is best to consult a local scholar.";
      const lowerInput = userMsg.text.toLowerCase();

      if (lowerInput.includes('forget') || lowerInput.includes('forgot')) {
        responseText = `If you forget something in your prayer, the ruling depends on what was forgotten. In the ${madhhab} school, if you missed a pillar (Rukn), you must return to it. If it was a sunnah, you may need Sujud as-Sahw (Prostration of Forgetfulness).`;
      } else if (lowerInput.includes('wudu') || lowerInput.includes('ablution')) {
        responseText = `Wudu is invalid if you sleep, pass wind, or use the bathroom. In the ${madhhab} school, bleeding ${madhhab === 'shafii' ? 'does NOT' : 'DOES'} break wudu.`;
      } else if (lowerInput.includes('fatiha')) {
        if (role === 'mamum') {
           if (madhhab === 'shafii') responseText = "As a Shafi'i Ma'mum, you MUST recite Al-Fatiha behind the Imam.";
           else if (madhhab === 'hanafi') responseText = "As a Hanafi Ma'mum, you should NOT recite Al-Fatiha. Listen to the Imam.";
           else responseText = "Generally, listen to the Imam in loud prayers and recite in quiet ones.";
        } else {
           responseText = "Al-Fatiha is a pillar of the prayer. You must recite it in every Rak'ah.";
        }
      } else if (lowerInput.includes('hands')) {
         if (madhhab === 'maliki') responseText = "In the Maliki school, it is preferred to leave the hands hanging by the sides (Sadl), although placing them on the chest (Qabd) is also valid.";
         else if (madhhab === 'hanafi') responseText = "Men place hands below the navel. Women place hands on the chest.";
         else responseText = "Place your right hand over your left, generally above the navel.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', text: responseText }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-display font-bold text-primary">Fiqh Assistant</h1>
          <p className="text-muted-foreground">Ask about rulings, mistakes, or method.</p>
        </div>

        <Card className="flex-1 flex flex-col bg-white/80 backdrop-blur shadow-sm border overflow-hidden">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id} 
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className={`h-8 w-8 ${msg.role === 'assistant' ? 'bg-primary' : 'bg-accent'}`}>
                    <AvatarFallback className="text-white">
                      {msg.role === 'assistant' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`p-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-none' 
                      : 'bg-secondary text-secondary-foreground rounded-tl-none'
                  }`}>
                    <Markdown content={msg.text} />
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                   <Avatar className="h-8 w-8 bg-primary">
                    <AvatarFallback><Bot className="h-4 w-4 text-white" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-secondary p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>
          
          <div className="p-4 border-t bg-white">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question (e.g., 'I forgot Al-Fatiha')..."
                className="flex-1 rounded-full border-gray-300 focus-visible:ring-primary"
              />
              <Button type="submit" size="icon" className="rounded-full bg-primary hover:bg-primary/90" disabled={!input.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
