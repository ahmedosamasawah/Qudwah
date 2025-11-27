import React from 'react';

export function Markdown({ content }: { content: string }) {
  // Very simple markdown parser for the MVP
  // In production, use react-markdown
  const processContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl md:text-4xl font-display font-bold mt-8 mb-4 text-primary">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-display font-bold mt-6 mb-3 text-foreground/90">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-serif font-semibold mt-5 mb-2 text-accent">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('*') || line.startsWith('-')) {
        return <li key={index} className="ml-4 list-disc marker:text-primary pl-2 mb-1">{line.replace(/^[\*\-]\s/, '')}</li>;
      }
      if (/^\d+\./.test(line)) {
        return <div key={index} className="flex gap-2 ml-2 mb-2"><span className="font-bold text-primary font-mono text-sm pt-1">{line.split('.')[0]}.</span><span>{line.replace(/^\d+\.\s/, '')}</span></div>;
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }
      
      // Bold text processing
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="mb-2 leading-relaxed text-foreground/80 text-lg font-serif">
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="font-bold text-foreground">{part.slice(2, -2)}</strong>;
            }
             if (part.startsWith('*') && part.endsWith('*')) {
              return <em key={i} className="italic text-foreground">{part.slice(1, -1)}</em>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return <div className="max-w-prose mx-auto">{processContent(content)}</div>;
}
