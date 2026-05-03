import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User, ArrowLeft, MoreVertical, PlusCircle, CheckCircle, Stethoscope, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  return new GoogleGenAI({ apiKey: key });
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function Assistant() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm here to help you understand your child's respiratory health. I can help track symptoms, suggest when to see a doctor, or answer general questions. How can I assist you today?",
      timestamp: '09:41 AM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = getGeminiClient();
      if (!ai) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'Add GEMINI_API_KEY to your .env file to enable the assistant.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        return;
      }
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: input,
        config: {
          systemInstruction: "You are a helpful AI Health Assistant for a child's respiratory tracker app. Your goal is to help parents understand symptoms like wheezing, cough, and asthma. Always provide clear, reassuring information but remind users that you are not a substitute for professional medical advice. If symptoms sound severe (blue lips, struggling to breathe), strongly advise calling emergency services or 911 immediately."
        }
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.text || "I'm sorry, I couldn't process that request.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again later.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <header className="flex items-center p-4 pb-2 justify-between border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-lg font-bold leading-tight tracking-tight">Health Assistant</h2>
          <span className="text-xs text-primary font-medium flex items-center gap-1">
            <span className="size-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
            Online
          </span>
        </div>
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-700">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={cn("flex items-end gap-3", msg.role === 'user' && "justify-end")}>
            {msg.role === 'assistant' && (
              <div className="bg-primary/10 flex items-center justify-center aspect-square rounded-full w-8 h-8 shrink-0">
                <Bot className="w-5 h-5 text-primary" />
              </div>
            )}
            <div className={cn("flex flex-col gap-1 max-w-[85%]", msg.role === 'user' ? "items-end" : "items-start")}>
              <span className="text-slate-500 text-[11px] font-medium mx-1">
                {msg.role === 'user' ? 'You' : 'AI Assistant'} • {msg.timestamp}
              </span>
              <div className={cn(
                "rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-sm",
                msg.role === 'user' 
                  ? "rounded-br-sm bg-primary text-white shadow-primary/20" 
                  : "rounded-bl-sm bg-slate-100 text-slate-900"
              )}>
                {msg.content}
              </div>
            </div>
            {msg.role === 'user' && (
              <div className="bg-slate-200 aspect-square rounded-full w-8 h-8 shrink-0 border border-white overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzwnBN6FCuaJvWLsS5QmTnDjVxwEAib9ECmAWwHfB4pQY26JoSfKlwZyo019P5lXHF1J4-U5FsmRGcIwXacK46UWdycOxSREzf1l6Z1c-FLYtrMMuOkOVrHxLUlgbqnNAwrqg13nN0N4sCdKQ55zvWn-oetPPs-XE_yIxSHlYR0sciq6-HGDv--DImRollK3kVlDE1yQVdYhQF6O_OZCi7_NaHJkjf8OVNrh0On2s-gKzAg68JmbbkrkDV1FDvYqRABHchGFrZTcs" 
                  alt="User"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-3">
            <div className="bg-primary/10 flex items-center justify-center aspect-square rounded-full w-8 h-8 shrink-0">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 bg-slate-100 text-slate-900 flex gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />

        {messages.length === 1 && (
          <div className="flex gap-2 flex-wrap mt-2">
            <SuggestionButton icon={<Activity className="w-4 h-4" />} label="Yes, a mild cough" onClick={() => setInput("Yes, he has a mild cough.")} />
            <SuggestionButton icon={<CheckCircle className="w-4 h-4" />} label="No other symptoms" onClick={() => setInput("No other symptoms.")} />
            <SuggestionButton icon={<Stethoscope className="w-4 h-4" />} label="When to see a doctor?" onClick={() => setInput("When should I see a doctor?")} />
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 mt-auto">
        <div className="flex items-center gap-2 bg-slate-100 rounded-full p-1 pr-2">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors rounded-full hover:bg-slate-200 shrink-0">
            <PlusCircle className="w-6 h-6" />
          </button>
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 placeholder-slate-400 text-slate-900" 
            placeholder="Message health assistant..." 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-2 text-white bg-primary rounded-full hover:bg-primary/90 transition-colors shrink-0 shadow-sm shadow-primary/20 flex items-center justify-center disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center mt-3">
          <span className="text-[10px] text-slate-400">AI-generated information is not a substitute for professional medical advice.</span>
        </div>
      </div>
    </div>
  );
}

function SuggestionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors px-4 text-primary"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
