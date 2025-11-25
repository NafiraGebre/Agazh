import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FlaskConical, Calculator, Globe, Book, Dna, Atom } from 'lucide-react';

const subjects = [
    { id: 'chem', name: 'Chemistry', icon: FlaskConical, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { id: 'math', name: 'Mathematics', icon: Calculator, color: '#f97316', bg: 'rgba(249, 115, 22, 0.1)' },
    { id: 'bio', name: 'Biology', icon: Dna, color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' },
    { id: 'phys', name: 'Physics', icon: Atom, color: '#a855f7', bg: 'rgba(168, 85, 247, 0.1)' },
    { id: 'hist', name: 'History', icon: Book, color: '#eab308', bg: 'rgba(234, 179, 8, 0.1)' },
    { id: 'geo', name: 'Geography', icon: Globe, color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.1)' },
];

const SubjectsList = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">My Subjects</h2>
            <div className="grid-stats">
                {subjects.map((sub) => (
                    <div
                        key={sub.id}
                        onClick={() => navigate(`/subjects/${sub.id}`)}
                        className="card cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col items-center justify-center p-8 gap-4 text-center"
                    >
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: sub.bg, color: sub.color }}
                        >
                            <sub.icon size={32} />
                        </div>
                        <h3 className="font-bold text-lg">{sub.name}</h3>
                        <p className="text-text-secondary text-sm">12 Notes • 3 Quizzes</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubjectsList;
