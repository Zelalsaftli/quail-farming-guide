import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Content } from '@google/genai';
import { ErrorDisplay } from './Error';

export const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'أهلاً بك! أنا مساعدك الذكي المتخصص في تربية السمان. كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن التغذية، الأمراض، أو أي تفاصيل أخرى.',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastUserMessageRef = useRef<ChatMessage | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    setError(null);
    setIsLoading(true);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: Date.now()
    };
    lastUserMessageRef.current = userMessage;

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const history: Content[] = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    try {
      const responseText = await sendMessageToGemini(userMessage.text, history);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      setError("حدث خطأ أثناء الاتصال بالمساعد الذكي. يرجى المحاولة لاحقاً.");
      setMessages(prev => prev.slice(0, -1)); // Remove user message on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastUserMessageRef.current) {
      handleSend(lastUserMessageRef.current.text);
    }
  };
  
  const handleFormSubmit = () => {
    handleSend(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleFormSubmit();
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] flex flex-col bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-4 md:p-6 flex items-center gap-4 text-white">
        <div className="bg-white/20 p-3 rounded-full">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg">المساعد البيطري الذكي</h2>
          <p className="text-primary-100 text-sm">مدعوم بالذكاء الاصطناعي</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-gray-50">
        {error ? (
          <ErrorDisplay message={error} onRetry={handleRetry} />
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-earth-500 text-white' : 'bg-primary-600 text-white'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                <div className={`max-w-[80%] rounded-2xl p-4 text-sm md:text-base leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-earth-100 text-earth-900 rounded-tr-none' 
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white">
                   <Bot size={16} />
                 </div>
                 <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center gap-2">
                   <Loader2 size={16} className="animate-spin text-primary-600" />
                   <span className="text-sm text-gray-500">جاري الكتابة...</span>
                 </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="relative flex items-center gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اكتب سؤالك هنا..."
            className="w-full bg-gray-100 border-0 rounded-2xl px-5 py-4 pr-12 text-gray-800 focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all resize-none h-14 max-h-32"
          />
          <button
            onClick={handleFormSubmit}
            disabled={isLoading || !input.trim()}
            className="absolute left-2 bg-primary-600 text-white p-2.5 rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="ml-0.5" />}
          </button>
        </div>
        <p className="text-xs text-center text-gray-400 mt-2">
          قد يرتكب الذكاء الاصطناعي أخطاء. يرجى مراجعة المعلومات الطبية الحساسة مع طبيب بيطري.
        </p>
      </div>
    </div>
  );
};