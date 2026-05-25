import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
  Sparkles,
  SendHorizontal,
  Zap,
  Calculator,
  FlaskConical,
  HelpCircle,
  PlusCircle,
  RotateCcw,
} from 'lucide-react';

const mentors = [
  {
    id: 'maths',
    name: 'Hypatia',
    role: 'Mathematics AI Tutor',
    icon: Calculator,
    gradient: 'from-[#4F46E5] to-[#7C3AED]',
    bgColor: 'bg-[#EEF2FF]',
    textColor: 'text-[#4F46E5]',
    avatarInitials: 'HP',
    initialMsg: 'Hello! I am Hypatia, your mathematics AI tutor. I can assist you with Algebra, Geometry, Calculus, or Trigonometry problems. What formula or concept shall we examine today?',
    suggestedPrompts: [
      'Explain the Pythagorean Theorem and give an example.',
      'How do I solve quadratic equations using the formula?',
      'Explain the concept of derivative in Calculus.',
      'Show me how to simplify trigonometric identities.',
    ],
  },
  {
    id: 'physics',
    name: 'Newton',
    role: 'Physics AI Tutor',
    icon: Zap,
    gradient: 'from-[#F59E0B] to-[#D97706]',
    bgColor: 'bg-[#FEF3C7]',
    textColor: 'text-[#D97706]',
    avatarInitials: 'NW',
    initialMsg: 'Greetings! I am Newton, your physics AI tutor. Let us discuss the laws of motion, thermodynamics, forces, electricity, or optics. What physics challenge are you working on?',
    suggestedPrompts: [
      'State and explain Newton\'s three laws of motion.',
      'What is the difference between speed and velocity?',
      'Explain the first law of thermodynamics simply.',
      'How does refraction of light work through a prism?',
    ],
  },
  {
    id: 'chemistry',
    name: 'Curie',
    role: 'Chemistry AI Tutor',
    icon: FlaskConical,
    gradient: 'from-[#10B981] to-[#059669]',
    bgColor: 'bg-[#D1FAE5]',
    textColor: 'text-[#10B981]',
    avatarInitials: 'CR',
    initialMsg: 'Hello! I am Curie, your chemistry AI tutor. We can explore the periodic table, chemical bonds, chemical equations, organic structures, or acids and bases. How can I help you in lab or theory today?',
    suggestedPrompts: [
      'Explain the difference between ionic and covalent bonds.',
      'How do I balance chemical reaction equations?',
      'What are organic compounds and carbon structures?',
      'Explain the pH scale and buffer solutions.',
    ],
  },
];

const mockBotResponses = {
  maths: [
    'That is a great mathematical inquiry. Let us solve it step-by-step: first, rewrite the equation; second, isolate the variables; third, check the values.',
    'A fantastic geometry question. Remember, the key is understanding the properties of the shape and applying the correct theorem.',
    'Calculus is all about rates of change and accumulation. Let us visualize the curve to understand the slope at this specific point.',
    'Trigonometry is highly symmetrical! Let us list the standard ratios (sine, cosine, tangent) and look for relationships.',
  ],
  physics: [
    'An interesting observation. In physics, we always start by identifying the forces acting on the body and sketching a free-body diagram.',
    'Recall that energy is conserved in closed systems. The potential energy at the peak converts fully into kinetic energy at the base.',
    'This relates directly to gravity. The acceleration remains a constant 9.8 m/s² downwards, neglecting wind resistance.',
    'Optics involves ray tracing. When light travels from a rarer to a denser medium, it bends towards the normal line.',
  ],
  chemistry: [
    'Chemistry is the study of matter! For this topic, note that valence electrons determine how atoms interact to form bonds.',
    'Balancing equations ensures the law of conservation of mass holds true. We must have the same number of each atom on both sides.',
    'The periodic table is arranged by atomic number. Elements in the same column/group share similar outer shell electronic structures.',
    'Let us look at the reaction rate. Temperature, concentration, and catalysts all increase the frequency of effective particle collisions.',
  ],
};

export default function AiAssistantPage() {
  const [activeMentor, setActiveMentor] = useState(mentors[0]);
  const [messages, setMessages] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  // Initialize messages for all mentors
  useEffect(() => {
    const initialMsgs = {};
    mentors.forEach((m) => {
      initialMsgs[m.id] = [
        {
          id: `init-${m.id}`,
          type: 'bot',
          text: m.initialMsg,
          time: 'Just now',
        },
      ];
    });
    setMessages(initialMsgs);
  }, []);

  const currentChatMessages = messages[activeMentor.id] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeMentor, isTyping]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // 1. Add User Message
    const userMsg = {
      id: `user-${Date.now()}`,
      type: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => ({
      ...prev,
      [activeMentor.id]: [...(prev[activeMentor.id] || []), userMsg],
    }));
    setInputValue('');

    // 2. Simulate AI tutor thinking and response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const responses = mockBotResponses[activeMentor.id];
      const botResponseText = responses[Math.floor(Math.random() * responses.length)];

      const botMsg = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => ({
        ...prev,
        [activeMentor.id]: [...(prev[activeMentor.id] || []), botMsg],
      }));
    }, 1500);
  };

  const handleResetChat = () => {
    setMessages((prev) => ({
      ...prev,
      [activeMentor.id]: [
        {
          id: `init-${activeMentor.id}-${Date.now()}`,
          type: 'bot',
          text: activeMentor.initialMsg,
          time: 'Just now',
        },
      ],
    }));
  };

  return (
    <DashboardLayout>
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

      <div className="w-full min-w-0 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
        {/* Page Header */}
        <div className="mb-5 flex-shrink-0">
          <h1 className="font-extrabold tracking-tight text-[#1E1B4B]" style={{ fontSize: 24 }}>
            AI Assistant
          </h1>
          <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
            Consult subject-specific AI mentors to clarify formulas, concepts, or homework questions.
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
          {/* LEFT SIDEBAR: Mentor Pick & Prompts */}
          <div className="w-full lg:w-[300px] flex flex-col gap-4 flex-shrink-0">
            {/* Tutor Selection Card */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h4 className="text-[14px] font-bold text-[#1E1B4B] mb-3">Select AI Mentor</h4>
              <div className="space-y-2">
                {mentors.map((mentor) => {
                  const MentorIcon = mentor.icon;
                  const isActive = activeMentor.id === mentor.id;
                  return (
                    <div
                      key={mentor.id}
                      onClick={() => {
                        setActiveMentor(mentor);
                      }}
                      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                        isActive
                          ? 'border-[#4F46E5] bg-[#EEF2FF]'
                          : 'border-transparent hover:bg-[#F8F7FF]'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-white flex-shrink-0 font-bold text-sm shadow-sm`}>
                        {mentor.avatarInitials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5 className="text-[13px] font-bold text-[#1E1B4B]">{mentor.name}</h5>
                        <p className="text-[11px] text-[#6B7280] truncate">{mentor.role}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Suggestions Card */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-5 flex-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col min-h-0 overflow-y-auto scrollbar-none">
              <div className="flex items-center gap-1.5 mb-3 text-[#4F46E5] flex-shrink-0">
                <HelpCircle size={15} />
                <h4 className="text-[13px] font-bold text-[#1E1B4B]">Suggested Prompts</h4>
              </div>
              <div className="space-y-2 flex-1 overflow-y-auto scrollbar-none">
                {activeMentor.suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="w-full p-3 rounded-xl border border-[#F0EDFF] hover:border-[#4F46E5] hover:bg-[#EEF2FF] bg-[#F8F7FF] text-left text-[11px] font-medium text-[#6B7280] hover:text-[#4F46E5] transition-all duration-200 leading-normal"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT VIEW: Chat Interface */}
          <div className="flex-1 bg-white border border-[#F0EDFF] rounded-[20px] shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col min-h-0">
            {/* Chat Room Header */}
            <div className="px-6 py-4 border-b border-[#F0EDFF] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${activeMentor.gradient} flex items-center justify-center text-white font-bold text-xs`}>
                  {activeMentor.avatarInitials}
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#1E1B4B] flex items-center gap-1.5">
                    {activeMentor.name}
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block animate-pulse" />
                  </h4>
                  <p className="text-[11px] text-[#6B7280]">{activeMentor.role}</p>
                </div>
              </div>

              {/* Reset action */}
              <button
                onClick={handleResetChat}
                className="p-2 rounded-xl text-[#9CA3AF] hover:text-[#EF4444] hover:bg-rose-50 transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                title="Reset Conversation"
              >
                <RotateCcw size={14} />
                <span>Reset Chat</span>
              </button>
            </div>

            {/* Chat Room Messages List */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 min-h-0 bg-[#F8F7FF]/35">
              {currentChatMessages.map((msg) => {
                const isBot = msg.type === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 max-w-[85%] ${
                      isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'
                    }`}
                  >
                    {/* Avatar Initials */}
                    <div
                      className={`w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center flex-shrink-0 shadow-sm ${
                        isBot
                          ? `bg-gradient-to-br ${activeMentor.gradient} text-white`
                          : 'bg-[#1E1B4B] text-white'
                      }`}
                    >
                      {isBot ? activeMentor.avatarInitials : 'ME'}
                    </div>

                    {/* Balloon Box */}
                    <div
                      className={`p-3.5 rounded-2xl shadow-sm text-[13px] leading-relaxed select-text ${
                        isBot
                          ? 'bg-white border border-[#F0EDFF] text-[#374151] rounded-tl-none'
                          : 'bg-[#4F46E5] text-white rounded-tr-none'
                      }`}
                    >
                      {msg.text}
                      <span
                        className={`text-[9px] block mt-1.5 text-right ${
                          isBot ? 'text-[#9CA3AF]' : 'text-white/60'
                        }`}
                      >
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* AI Typing Indicator */}
              {isTyping && (
                <div className="flex items-start gap-3 max-w-[85%] mr-auto">
                  <div className={`w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center flex-shrink-0 shadow-sm bg-gradient-to-br ${activeMentor.gradient} text-white`}>
                    {activeMentor.avatarInitials}
                  </div>
                  <div className="bg-white border border-[#F0EDFF] p-3.5 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '200ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] dot-bounce" style={{ animationDelay: '400ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Send Area */}
            <div className="p-4 border-t border-[#F0EDFF] flex-shrink-0 bg-white rounded-b-[20px]">
              <div className="flex gap-2.5 items-center">
                <input
                  type="text"
                  placeholder={`Ask ${activeMentor.name} a question about ${activeMentor.id}...`}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isTyping) handleSendMessage();
                  }}
                  disabled={isTyping}
                  className="flex-1 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl px-4 py-3 text-xs text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all disabled:opacity-60 font-sans"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={isTyping || !inputValue.trim()}
                  className="w-10 h-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center cursor-pointer transition hover:bg-[#4338CA] disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <SendHorizontal size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
