import { useState, useEffect, useRef } from 'react';
import { Bot, X, Minus, SendHorizontal } from 'lucide-react';

const botResponses = [
  'Great question! Let me help you understand this concept better.',
  'Sure! This is a common topic in your grade. Here is a simple explanation...',
  'I can definitely help with that. Which chapter are you studying currently?',
  'That is an important topic for your exams. Let me break it down for you step by step.',
  'Good thinking! Here is what you need to know about this.',
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hi! I am EduBot AI, your personal study assistant. How can I help you today?',
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // 1. Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // 2. Set bot typing simulation
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      // 3. Random response
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: randomResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1200);
  };

  const handleQuickReply = (chipText) => {
    setInputValue(chipText);
    inputRef.current?.focus();
  };

  const lastMessage = messages[messages.length - 1];
  const isLastMessageBot = lastMessage && lastMessage.type === 'bot';

  return (
    <>
      {/* Styles for typing bounce animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
        .dot-bounce {
          animation: typingBounce 1.2s infinite ease-in-out;
        }
      ` }} />

      {/* TRIGGER BUTTON (Always visible) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-7 right-7 z-[999] w-14 h-14 rounded-full border-none cursor-pointer flex items-center justify-center shadow-[0_8px_25px_rgba(79,70,229,0.4)] hover:scale-110 hover:shadow-[0_12px_35px_rgba(79,70,229,0.5)] transition-all duration-300 select-none"
        style={{
          background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
        }}
      >
        {/* Pulse Ring (visible only when closed) */}
        {!isOpen && (
          <div className="absolute -inset-1 border-2 border-[#4F46E5]/40 rounded-full animate-ping pointer-events-none" />
        )}

        {/* Icon toggles */}
        <div className="relative w-6 h-6 flex items-center justify-center">
          <div
            className={`absolute transition-all duration-300 ${
              isOpen ? 'opacity-0 scale-75 rotate-45' : 'opacity-100 scale-100'
            }`}
          >
            <Bot size={24} className="text-white" />
          </div>
          <div
            className={`absolute transition-all duration-300 ${
              isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75 -rotate-45'
            }`}
          >
            <X size={24} className="text-white" />
          </div>
        </div>
      </button>

      {/* CHAT WINDOW */}
      <div
        className={`fixed z-[998] border border-[#F0EDFF] bg-white overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none bottom-0 right-0 left-0 w-full rounded-t-[20px] rounded-b-none h-[450px] sm:bottom-24 sm:right-7 sm:left-auto sm:w-[360px] sm:h-[500px] sm:rounded-[20px] ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        {/* CHAT HEADER */}
        <div
          className="p-[16px_20px] flex items-center justify-between text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold leading-tight">EduBot AI</h4>
              <p className="text-[12px] text-white/70 leading-none mt-1">Always here to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white bg-transparent border-none cursor-pointer p-1"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white bg-transparent border-none cursor-pointer p-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* MESSAGES AREA */}
        <div className="flex-1 overflow-y-auto p-4 bg-[#F8F7FF] flex flex-col gap-3 scrollbar-thin">
          {messages.map((msg) => {
            const isBot = msg.type === 'bot';
            return (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] fade-in-up ${
                  isBot ? 'self-start' : 'self-end'
                }`}
              >
                <div className={`flex items-start gap-2 ${isBot ? '' : 'flex-row-reverse'}`}>
                  {isBot && (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
                      <Bot size={14} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`p-[10px_14px] text-[13px] leading-relaxed shadow-[0_1px_4px_rgba(0,0,0,0.06)] ${
                      isBot
                        ? 'bg-white border border-[#F0EDFF] text-[#374151] rounded-[4px_16px_16px_16px]'
                        : 'text-white rounded-[16px_4px_16px_16px]'
                    }`}
                    style={
                      isBot
                        ? {}
                        : { background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }
                    }
                  >
                    {msg.text}
                  </div>
                </div>
                <span
                  className={`text-[11px] text-[#9CA3AF] mt-1 ${
                    isBot ? 'ml-9' : 'text-right'
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex flex-col max-w-[85%] self-start fade-in-up">
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="bg-white border border-[#F0EDFF] text-[#374151] rounded-[4px_16px_16px_16px] p-[10px_14px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-center gap-1 h-[38px] w-[56px] justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* QUICK REPLY CHIPS */}
        {isLastMessageBot && !isTyping && (
          <div className="flex flex-wrap gap-2 px-4 pb-3 bg-[#F8F7FF] flex-shrink-0">
            {['Explain a concept', 'Help with Maths', 'Physics doubt'].map((chip) => (
              <button
                key={chip}
                onClick={() => handleQuickReply(chip)}
                className="bg-white border-1.5 border-[#EDE9FE] hover:bg-[#EEF2FF] hover:border-[#4F46E5] hover:scale-105 active:scale-95 text-[#4F46E5] text-xs font-semibold px-[14px] py-[6px] rounded-full cursor-pointer transition-all duration-200"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* INPUT AREA */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-[12px_16px] bg-white border-t border-[#F0EDFF] flex items-center gap-[10px] flex-shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 py-[10px] px-4 bg-[#F8F7FF] border-1.5 border-[#F0EDFF] focus:border-[#4F46E5] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.08)] transition-all duration-300 font-sans"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-[38px] h-[38px] rounded-lg border-none flex items-center justify-center text-white cursor-pointer bg-[#4F46E5] hover:bg-[#4338CA] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            <SendHorizontal size={16} />
          </button>
        </form>
      </div>
    </>
  );
}
