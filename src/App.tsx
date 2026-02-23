/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowLeft, 
  MessageCircle, 
  ChevronRight, 
  ClipboardCheck, 
  Stethoscope, 
  User, 
  Brain, 
  Activity, 
  ShieldCheck,
  HelpCircle,
  RefreshCcw,
  Sparkles,
  AlertCircle,
  Users
} from 'lucide-react';
import Markdown from 'react-markdown';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';
import { getSpineAdvice } from './services/geminiService';

// --- Types ---

type Role = 'patient' | 'professional';
type View = 'landing' | 'quiz' | 'chat';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// --- Data ---

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the most common cause of non-specific low back pain?",
    options: ["Disc herniation", "Spinal stenosis", "A complex mix of bio-psycho-social factors", "Poor posture"],
    correctIndex: 2,
    explanation: "Most low back pain is 'non-specific', meaning it's not caused by a single structural issue but a combination of physical, psychological, and social factors."
  },
  {
    id: 2,
    question: "True or False: 'Hurt' always means 'Harm' in chronic low back pain.",
    options: ["True", "False"],
    correctIndex: 1,
    explanation: "In chronic pain, the nervous system can become oversensitive. Feeling pain (hurt) during movement doesn't necessarily mean you are damaging your tissues (harm)."
  },
  {
    id: 3,
    question: "Which of these is a 'Red Flag' that requires immediate medical attention?",
    options: ["Muscle stiffness", "Pain that radiates to the leg", "Loss of bladder or bowel control", "Pain when bending forward"],
    correctIndex: 2,
    explanation: "Loss of bladder/bowel control or saddle anesthesia are signs of Cauda Equina Syndrome, a medical emergency."
  },
  {
    id: 4,
    question: "What is the 'Biopsychosocial' model?",
    options: ["A type of surgery", "A framework considering biological, psychological, and social factors in health", "A strict exercise regimen", "A psychological therapy only"],
    correctIndex: 1,
    explanation: "The BPS model recognizes that pain is influenced by biological (tissues), psychological (thoughts/emotions), and social (environment/work) factors."
  }
];

// --- Components ---

const RoleCard = ({ role, active, onClick, icon: Icon, title, desc }: any) => (
  <button
    onClick={() => onClick(role)}
    className={cn(
      "p-6 rounded-3xl text-left transition-all duration-500 border-2 group",
      active 
        ? "bg-ink text-paper border-ink shadow-2xl scale-105" 
        : "bg-white border-ink/5 hover:border-accent/50 hover:bg-accent/5"
    )}
  >
    <div className={cn(
      "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors",
      active ? "bg-accent text-ink" : "bg-ink/5 text-ink group-hover:bg-accent/20"
    )}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-2">{title}</h3>
    <p className={cn("text-sm font-serif", active ? "opacity-80" : "opacity-60")}>{desc}</p>
  </button>
);

export default function App() {
  const [role, setRole] = useState<Role>('patient');
  const [view, setView] = useState<View>('landing');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: string, text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleQuizAnswer = (index: number) => {
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === QUIZ_QUESTIONS[quizIndex].correctIndex) {
      setQuizScore(quizScore + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setView('chat');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d4a373', '#1a1a1a']
      });
    }
  };

  const handleChatSubmit = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getSpineAdvice(userMsg, 5, role);
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-accent/30">
      {/* Navigation Header */}
      <nav className="p-6 flex items-center justify-between border-b border-ink/5 sticky top-0 bg-paper/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
          <div className="w-8 h-8 bg-ink text-paper rounded-lg flex items-center justify-center font-display font-bold">LQ</div>
          <span className="font-display font-bold uppercase tracking-tighter text-xl">Lumbar Quest</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setView('quiz')}
            className={cn("text-sm font-display font-bold uppercase tracking-widest px-4 py-2 rounded-full transition-all", view === 'quiz' ? "bg-ink text-paper" : "hover:bg-ink/5")}
          >
            Quiz
          </button>
          <button 
            onClick={() => setView('chat')}
            className={cn("text-sm font-display font-bold uppercase tracking-widest px-4 py-2 rounded-full transition-all", view === 'chat' ? "bg-ink text-paper" : "hover:bg-ink/5")}
          >
            Consult
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          
          {/* --- LANDING VIEW --- */}
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16 py-12"
            >
              <div className="text-center space-y-6">
                <motion.h1 
                  className="editorial-title"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  The Spine <br /> <span className="text-accent">Guardian</span>
                </motion.h1>
                <p className="max-w-2xl mx-auto text-xl md:text-2xl font-serif italic text-forest/70">
                  "Empowering patients and professionals with evidence-based wisdom for low back pain recovery."
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <RoleCard 
                  role="patient"
                  active={role === 'patient'}
                  onClick={setRole}
                  icon={User}
                  title="I am a Patient"
                  desc="I want to understand my pain, find gentle movements, and get supportive guidance."
                />
                <RoleCard 
                  role="professional"
                  active={role === 'professional'}
                  onClick={setRole}
                  icon={Stethoscope}
                  title="I am a Professional"
                  desc="I want clinical insights, BPS framework applications, and patient education strategies."
                />
              </div>

              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => setView('quiz')}
                  className="btn-primary flex items-center gap-3 group"
                >
                  Start Assessment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* --- QUIZ VIEW --- */}
          {view === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto space-y-12 py-12"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="text-accent font-display font-bold uppercase tracking-widest text-sm">Question {quizIndex + 1} / {QUIZ_QUESTIONS.length}</div>
                  <div className="text-ink/40 font-serif italic">Score: {quizScore}</div>
                </div>
                <div className="h-2 bg-ink/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
                  {QUIZ_QUESTIONS[quizIndex].question}
                </h2>

                <div className="grid gap-4">
                  {QUIZ_QUESTIONS[quizIndex].options.map((option, i) => (
                    <button
                      key={i}
                      disabled={showExplanation}
                      onClick={() => handleQuizAnswer(i)}
                      className={cn(
                        "p-6 rounded-2xl text-left border-2 transition-all duration-300 font-serif text-lg",
                        selectedOption === i 
                          ? (i === QUIZ_QUESTIONS[quizIndex].correctIndex ? "bg-emerald-50 border-emerald-500 text-emerald-900" : "bg-red-50 border-red-500 text-red-900")
                          : "bg-white border-ink/5 hover:border-accent/30 hover:bg-accent/5"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {selectedOption === i && (
                          i === QUIZ_QUESTIONS[quizIndex].correctIndex ? <ShieldCheck className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 bg-forest text-paper rounded-3xl space-y-4 shadow-xl"
                    >
                      <div className="flex items-center gap-2 font-display font-bold uppercase tracking-widest text-xs text-accent">
                        <Brain className="w-4 h-4" /> The Wisdom Behind
                      </div>
                      <p className="font-serif text-lg leading-relaxed opacity-90">
                        {QUIZ_QUESTIONS[quizIndex].explanation}
                      </p>
                      <button 
                        onClick={nextQuestion}
                        className="w-full py-4 bg-accent text-ink rounded-xl font-display font-bold uppercase tracking-widest hover:bg-paper transition-colors"
                      >
                        {quizIndex < QUIZ_QUESTIONS.length - 1 ? "Next Question" : "Finish & Consult"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* --- CHAT VIEW --- */}
          {view === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/20 rounded-2xl">
                    {role === 'patient' ? <User className="w-6 h-6 text-accent" /> : <Stethoscope className="w-6 h-6 text-accent" />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold uppercase tracking-tighter font-display">
                      {role === 'patient' ? 'Spine Guide' : 'Clinical Consultant'}
                    </h2>
                    <p className="text-sm text-forest/60 font-serif italic">
                      {role === 'patient' ? 'Personalized support for your recovery.' : 'Evidence-based insights for clinical practice.'}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setRole(role === 'patient' ? 'professional' : 'patient')}
                  className="text-xs font-display font-bold uppercase tracking-widest px-4 py-2 border border-ink/10 rounded-full hover:bg-ink/5 transition-all"
                >
                  Switch to {role === 'patient' ? 'Professional' : 'Patient'}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 p-4 scrollbar-hide">
                {chatHistory.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                    <MessageCircle className="w-12 h-12" />
                    <p className="font-serif italic text-xl">"How can I assist your quest for a healthier spine today?"</p>
                  </div>
                )}
                {chatHistory.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex",
                      msg.role === 'user' ? "justify-end" : "justify-start"
                    )}
                  >
                    <div className={cn(
                      "max-w-[80%] p-6 rounded-3xl shadow-sm",
                      msg.role === 'user' 
                        ? "bg-ink text-paper rounded-tr-none" 
                        : "bg-white border border-ink/5 rounded-tl-none markdown-body"
                    )}>
                      {msg.role === 'ai' ? <Markdown>{msg.text}</Markdown> : msg.text}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-ink/5 p-4 rounded-3xl flex gap-2">
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-accent rounded-full" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-accent rounded-full" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-accent rounded-full" />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 p-4 bg-white rounded-3xl border border-ink/5 shadow-xl flex gap-4">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleChatSubmit()}
                  placeholder={role === 'patient' ? "Ask about your pain, movements, or mindset..." : "Inquire about clinical reasoning, BPS factors, or red flags..."}
                  className="flex-1 bg-transparent outline-none font-serif text-lg"
                />
                <button 
                  onClick={handleChatSubmit}
                  disabled={isTyping || !chatInput.trim()}
                  className="p-4 bg-accent text-ink rounded-2xl hover:bg-ink hover:text-paper transition-all disabled:opacity-50"
                >
                  <Sparkles className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="max-w-6xl mx-auto p-12 border-t border-ink/5 text-center space-y-4">
        <div className="flex justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
          <Activity className="w-6 h-6" />
          <Brain className="w-6 h-6" />
          <Users className="w-6 h-6" />
        </div>
        <p className="text-xs font-display font-bold uppercase tracking-widest opacity-30">
          Lumbar Quest — Biopsychosocial Care Framework
        </p>
      </footer>
    </div>
  );
}
