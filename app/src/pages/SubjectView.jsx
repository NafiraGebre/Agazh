import React, { useState } from 'react';
import NoteView from '../components/NoteView';
import AIChat from '../components/AIChat';
import { chemContent } from '../data/chemContent';
import { Bot, BookText, PanelRightClose, PanelRightOpen, Headphones, FileText, AlertCircle } from 'lucide-react';

const SubjectView = () => {
    const [showAI, setShowAI] = useState(true);
    const [examMode, setExamMode] = useState(false);
    const [showSourceGuide, setShowSourceGuide] = useState(false);

    return (
        <div className="flex h-full gap-4 overflow-hidden relative">
            <div className={`flex flex-col h-full transition-all duration-300 ease-in-out ${showAI ? 'w-2/3' : 'w-full'}`}>
                <div className="flex items-center justify-between mb-4 shrink-0">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30">
                                <BookText size={24} />
                            </div>
                            Chemistry Review
                        </h2>

                        {/* NotebookLM-style Audio Overview */}
                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-secondary border border-border text-sm font-medium hover:bg-bg-tertiary transition-colors">
                            <Headphones size={16} />
                            <span>Audio Overview</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setExamMode(!examMode)}
                            className={`btn btn-ghost gap-2 ${examMode ? 'bg-orange-500/10 text-orange-500' : ''}`}
                            title={examMode ? "Exit Exam Mode" : "Enter Exam Mode"}
                        >
                            <AlertCircle size={20} />
                            <span className="hidden sm:inline">{examMode ? 'Exit Exam' : 'Exam Mode'}</span>
                        </button>

                        <button
                            onClick={() => setShowAI(!showAI)}
                            className={`btn btn-ghost gap-2 ${showAI ? 'bg-accent/10 text-accent' : ''}`}
                            title={showAI ? "Hide AI Assistant" : "Show AI Assistant"}
                        >
                            {showAI ? <PanelRightClose size={20} /> : <Bot size={20} />}
                            <span className="hidden sm:inline">{showAI ? 'Hide AI' : 'Ask AI'}</span>
                        </button>
                    </div>
                </div>

                <div className="card flex-1 overflow-hidden p-0 relative group">
                    <NoteView content={chemContent} />

                    {/* Source Guide Overlay */}
                    {showSourceGuide && (
                        <div className="absolute inset-0 bg-bg-secondary/95 backdrop-blur-sm z-10 p-8 overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold">Source Guide</h3>
                                <button onClick={() => setShowSourceGuide(false)} className="btn btn-ghost">Close</button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 border border-border rounded-lg">
                                    <h4 className="font-bold mb-2">Periodic Table</h4>
                                    <p className="text-sm text-text-secondary">Key concepts: Atom, Element, Groups, Isotopes.</p>
                                </div>
                                <div className="p-4 border border-border rounded-lg">
                                    <h4 className="font-bold mb-2">Moles & Stoichiometry</h4>
                                    <p className="text-sm text-text-secondary">Key concepts: Avogadro's Number, Molar Mass, Ideal Gas Law.</p>
                                </div>
                                <div className="p-4 border border-border rounded-lg">
                                    <h4 className="font-bold mb-2">Bonding</h4>
                                    <p className="text-sm text-text-secondary">Key concepts: Ionic, Covalent, Metallic, Hydrogen Bonds.</p>
                                </div>
                                <div className="p-4 border border-border rounded-lg">
                                    <h4 className="font-bold mb-2">Reactions</h4>
                                    <p className="text-sm text-text-secondary">Key concepts: Synthesis, Decomposition, Redox, Acid-Base.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Source Guide Toggle */}
                    <button
                        onClick={() => setShowSourceGuide(!showSourceGuide)}
                        className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-4 py-2 bg-bg-primary border border-border rounded-full shadow-lg hover:bg-bg-secondary transition-all"
                    >
                        <FileText size={16} />
                        <span className="text-sm font-medium">Source Guide</span>
                    </button>
                </div>
            </div>

            <div className={`transition-all duration-300 ease-in-out h-full ${showAI ? 'w-1/3 opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-10 overflow-hidden'}`}>
                <AIChat examMode={examMode} />
            </div>
        </div>
    );
};

export default SubjectView;
