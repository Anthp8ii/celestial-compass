import React, { useState, useRef, useEffect } from 'react';
import type { ZodiacSign, ChatMessage } from '../types';
import { Constellation } from './Constellation';
import { SendIcon } from './icons/SendIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ChatInterfaceProps {
  sign: ZodiacSign;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isProcessing: boolean;
}

const suggestedPrompts = [
  "What's my horoscope for today?",
  "Tell me about my strengths.",
  "What are my lucky numbers?",
];

const SimpleMarkdown: React.FC<{ text: string }> = React.memo(({ text }) => {
  const safeText = text || '';
  const html = safeText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ sign, messages, onSendMessage, isProcessing }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };
  
  const handlePromptClick = (prompt: string) => {
    onSendMessage(prompt);
  };

  const isModelReplying = isProcessing && messages[messages.length - 1]?.role === 'model';

  return (
    <div className="animate-fade-in flex flex-col h-[calc(100vh-200px)] md:h-[calc(100vh-240px)] bg-white border border-slate-200 rounded-xl shadow-lg shadow-teal-500/10 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 animate-pop-in ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
             {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-5 h-5 text-teal-600" />
              </div>
            )}
            <div className={`p-4 rounded-xl max-w-md ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-teal-50 text-slate-700 rounded-bl-none'}`}>
              {msg.role === 'model' && index === 0 && (
                <div className="mb-4">
                  <Constellation stars={sign.stars} lines={sign.lines} />
                </div>
              )}
              <SimpleMarkdown text={msg.content} />
            </div>
          </div>
        ))}

        {isModelReplying && (
           <div className="flex gap-3 animate-pop-in">
             <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-5 h-5 text-teal-600" />
              </div>
              <div className="p-4 rounded-xl max-w-md bg-teal-50 text-slate-700 rounded-bl-none flex items-center gap-2">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse [animation-delay:0.4s]"></span>
              </div>
           </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {!isModelReplying && messages.length > 0 && (
        <div className="p-4 flex gap-2 justify-center flex-wrap">
          {suggestedPrompts.map(prompt => (
            <button 
              key={prompt}
              onClick={() => handlePromptClick(prompt)}
              className="px-3 py-1 bg-white border border-slate-300 rounded-full text-sm text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 flex items-center gap-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask the cosmos..."
          disabled={isProcessing}
          className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isProcessing || !inputValue.trim()}
          className="p-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed disabled:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-500 flex-shrink-0"
          aria-label="Send message"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};