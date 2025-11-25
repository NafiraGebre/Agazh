import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

const AIChat = ({ examMode = false }) => {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            text: examMode
                ? 'Exam Mode Active. I will ask you questions based on the material. I will cite sources for my questions. Ready to begin?'
                : 'Hello! I am your AI study assistant. I can help you understand this chemistry note, create quizzes, or explain complex topics. What do you need help with?'
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Reset chat when mode changes
    useEffect(() => {
        setMessages([{
            role: 'ai',
            text: examMode
                ? 'Exam Mode Active. I will ask you questions based on the material. I will cite sources for my questions. Ready to begin?'
                : 'Hello! I am your AI study assistant. I can help you understand this chemistry note, create quizzes, or explain complex topics. What do you need help with?'
        }]);
    }, [examMode]);

    const handleSend = () => {
        if (!input.trim()) return;
        const newMessages = [...messages, { role: 'user', text: input }];
        setMessages(newMessages);
        setInput('');
        setIsTyping(true);

        // Mock response logic
        setTimeout(() => {
            let responseText = "I can help with that! Could you be more specific?";
            let citation = null;
            let isQuestionDone = false;

            const lowerInput = input.toLowerCase();

            if (examMode) {
                if (lowerInput.includes('yes') || lowerInput.includes('ready')) {
                    responseText = "Great. Question 1: What is the trend for atomic radius as you move down a group?";
                    citation = "Periodic Table Trends";
                } else if (lowerInput.includes('increase') || lowerInput.includes('larger')) {
                    responseText = "Correct! Atomic radius increases down a group because new electron shells are added.";
                    citation = "Periodic Table Trends";
                    isQuestionDone = true;
                } else {
                    responseText = "That's not quite right. Remember that adding shells increases the distance from the nucleus.";
                    citation = "Periodic Table Trends";
                }
            } else {
                if (lowerInput.includes('quiz') || lowerInput.includes('test')) {
                    responseText = "Sure! Here's a quick question: What is the trend for atomic radius as you move down a group in the periodic table?";
                } else if (lowerInput.includes('explain') || lowerInput.includes('what is')) {
                    responseText = "Based on the notes, that concept relates to the interaction of electrons and the nucleus. Would you like a simplified analogy?";
                } else if (lowerInput.includes('periodic table')) {
                    responseText = "The Periodic Table is organized by atomic number. Rows are periods, columns are groups. Elements in the same group have similar valence electron configurations.";
                }
            }

            setMessages(prev => [...prev, {
                role: 'ai',
                text: responseText,
                citation: citation,
                isQuestionDone: isQuestionDone
            }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="card h-full flex flex-col p-0 overflow-hidden bg-white/80 dark:bg-black/40 backdrop-blur-md border-l border-border transition-all duration-300">
            <div className={`p-4 border-b border-border flex items-center gap-2 ${examMode ? 'bg-orange-500/10' : 'bg-accent/10'}`}>
                <div className={`p-1.5 rounded-lg text-white ${examMode ? 'bg-orange-500' : 'bg-accent'}`}>
                    {examMode ? <AlertCircle size={18} /> : <Sparkles size={18} />}
                </div>
                <div>
                    <h3 className="font-bold text-sm">{examMode ? 'Exam Mode' : 'Addis AI'}</h3>
                    <p className="text-xs text-text-secondary">{examMode ? 'Strict Assessment' : 'Always here to help'}</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? (examMode ? 'bg-orange-500 text-white' : 'bg-accent text-white') : 'bg-bg-tertiary text-text-primary'}`}>
                            {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                        </div>
                        <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                            <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'ai'
                                    ? 'bg-bg-secondary shadow-sm border border-border rounded-tl-none'
                                    : (examMode ? 'bg-orange-500 text-white rounded-tr-none shadow-md' : 'bg-accent text-white rounded-tr-none shadow-md')
                                }`}>
                                {msg.text}
                            </div>

                            {/* Citation & Status for AI messages */}
                            {msg.role === 'ai' && (msg.citation || msg.isQuestionDone) && (
                                <div className="flex gap-2 mt-1">
                                    {msg.citation && (
                                        <div className="flex items-center gap-1 text-[10px] text-text-secondary bg-bg-tertiary px-2 py-1 rounded-full border border-border">
                                            <BookOpen size={10} />
                                            <span>Source: {msg.citation}</span>
                                        </div>
                                    )}
                                    {msg.isQuestionDone && (
                                        <div className="flex items-center gap-1 text-[10px] text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full border border-green-200 dark:border-green-800">
                                            <CheckCircle size={10} />
                                            <span>Done</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0 ${examMode ? 'bg-orange-500' : 'bg-accent'}`}>
                            <Bot size={16} />
                        </div>
                        <div className="bg-bg-secondary p-3 rounded-2xl rounded-tl-none border border-border flex gap-1 items-center">
                            <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                            <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                            <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-border bg-bg-secondary/50">
                <div className="flex gap-2 relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={examMode ? "Answer the question..." : "Ask about your notes..."}
                        className="flex-1 bg-bg-primary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-inner"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className={`btn p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 ${examMode ? 'bg-orange-500 text-white hover:bg-orange-600' : 'btn-primary'}`}
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChat;
