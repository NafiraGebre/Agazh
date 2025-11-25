import React, { useState } from 'react';
import { Calculator, BrainCircuit, CheckCircle, XCircle, ArrowRight, RefreshCw, BookOpen } from 'lucide-react';
import { chemQuiz } from '../data/chemQuiz';
import { useNavigate } from 'react-router-dom';

const Tools = () => {
    const [activeTab, setActiveTab] = useState('assessment'); // Default to assessment for demo
    const [assessmentState, setAssessmentState] = useState('intro'); // intro, taking, results
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const navigate = useNavigate();

    const handleStart = () => {
        setAssessmentState('taking');
        setCurrentQuestion(0);
        setAnswers({});
    };

    const handleAnswer = (optionIndex) => {
        setAnswers({ ...answers, [currentQuestion]: optionIndex });
        if (currentQuestion < chemQuiz.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setAssessmentState('results');
        }
    };

    const calculateGaps = () => {
        const gaps = {};
        chemQuiz.forEach((q, idx) => {
            if (answers[idx] !== q.correctAnswer) {
                if (!gaps[q.section]) gaps[q.section] = 0;
                gaps[q.section]++;
            }
        });
        return Object.entries(gaps).sort((a, b) => b[1] - a[1]); // Sort by most missed
    };

    const score = Object.keys(answers).filter(idx => answers[idx] === chemQuiz[idx].correctAnswer).length;

    return (
        <div className="h-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Tools & Assessments</h2>
                <div className="flex bg-bg-secondary p-1 rounded-lg border border-border">
                    <button
                        onClick={() => setActiveTab('desmos')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'desmos' ? 'bg-accent text-white shadow-sm' : 'text-text-secondary hover:text-text-primary'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <Calculator size={16} />
                            <span>Calculator</span>
                        </div>
                    </button>
                    <button
                        onClick={() => setActiveTab('assessment')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'assessment' ? 'bg-accent text-white shadow-sm' : 'text-text-secondary hover:text-text-primary'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <BrainCircuit size={16} />
                            <span>Knowledge Check</span>
                        </div>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden card p-0 bg-white dark:bg-bg-secondary relative">
                {activeTab === 'desmos' ? (
                    <iframe
                        src="https://www.desmos.com/calculator?embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        title="Desmos Calculator"
                    ></iframe>
                ) : (
                    <div className="h-full overflow-y-auto">
                        {assessmentState === 'intro' && (
                            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                                <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
                                    <BrainCircuit size={48} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-text-primary">Chemistry Knowledge Gap Assessment</h3>
                                <p className="text-text-secondary max-w-md mb-8">
                                    Take this 6-question diagnostic test to identify your weak spots in Chemistry. We'll analyze your results and suggest specific study sections.
                                </p>
                                <button onClick={handleStart} className="btn btn-primary px-8 py-3 text-lg">
                                    Start Assessment
                                </button>
                            </div>
                        )}

                        {assessmentState === 'taking' && (
                            <div className="max-w-2xl mx-auto p-8 h-full flex flex-col justify-center">
                                <div className="mb-8">
                                    <div className="flex justify-between text-sm text-text-secondary mb-2">
                                        <span>Question {currentQuestion + 1} of {chemQuiz.length}</span>
                                        <span>{chemQuiz[currentQuestion].section}</span>
                                    </div>
                                    <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-accent transition-all duration-300"
                                            style={{ width: `${((currentQuestion + 1) / chemQuiz.length) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-6">{chemQuiz[currentQuestion].question}</h3>

                                <div className="grid gap-3">
                                    {chemQuiz[currentQuestion].options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleAnswer(idx)}
                                            className="p-4 rounded-xl border border-border text-left hover:bg-accent/5 hover:border-accent transition-all flex items-center justify-between group"
                                        >
                                            <span>{option}</span>
                                            <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 text-accent transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {assessmentState === 'results' && (
                            <div className="max-w-3xl mx-auto p-8">
                                <div className="text-center mb-8">
                                    <div className="inline-block p-4 rounded-full bg-accent/10 text-accent mb-4">
                                        <CheckCircle size={48} />
                                    </div>
                                    <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
                                    <p className="text-text-secondary">
                                        You scored <span className="text-accent font-bold">{score}/{chemQuiz.length}</span>
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="card bg-bg-primary border-border">
                                        <h3 className="font-bold mb-4 flex items-center gap-2">
                                            <XCircle className="text-red-500" size={20} />
                                            Knowledge Gaps Identified
                                        </h3>
                                        {calculateGaps().length > 0 ? (
                                            <div className="flex flex-col gap-3">
                                                {calculateGaps().map(([section, count]) => (
                                                    <div key={section} className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex justify-between items-center">
                                                        <span className="font-medium text-red-600 dark:text-red-400">{section}</span>
                                                        <span className="text-xs bg-bg-primary px-2 py-1 rounded text-text-secondary">Missed {count}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-green-500">No major gaps found! Great job!</p>
                                        )}
                                    </div>

                                    <div className="card bg-bg-primary border-border">
                                        <h3 className="font-bold mb-4 flex items-center gap-2">
                                            <BookOpen className="text-accent" size={20} />
                                            Recommended Actions
                                        </h3>
                                        {calculateGaps().length > 0 ? (
                                            <div className="flex flex-col gap-3">
                                                <p className="text-sm text-text-secondary mb-2">Based on your results, you should focus on:</p>
                                                {calculateGaps().map(([section]) => (
                                                    <button
                                                        key={section}
                                                        onClick={() => navigate('/subjects/chem')}
                                                        className="p-3 bg-accent/10 border border-accent/20 rounded-lg text-left hover:bg-accent/20 transition-colors flex items-center justify-between group"
                                                    >
                                                        <span className="font-medium text-accent">Review: {section}</span>
                                                        <ArrowRight size={16} className="text-accent group-hover:translate-x-1 transition-transform" />
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-4">
                                                <p className="mb-4">You're ready for the next level!</p>
                                                <button onClick={() => handleStart()} className="btn btn-ghost text-sm">
                                                    <RefreshCw size={14} className="mr-2" />
                                                    Retake Quiz
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tools;
