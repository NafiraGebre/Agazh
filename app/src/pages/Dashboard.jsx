import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Award, Clock, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
    const { user } = useApp();

    const data = [
        { name: 'Mon', hours: 2 },
        { name: 'Tue', hours: 3.5 },
        { name: 'Wed', hours: 1.5 },
        { name: 'Thu', hours: 4 },
        { name: 'Fri', hours: 3 },
        { name: 'Sat', hours: 5 },
        { name: 'Sun', hours: 2 },
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Personalized Learning Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 to-emerald-700 p-8 text-white shadow-lg">
                <div className="relative z-10 flex flex-col items-start gap-4">
                    <div className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                        ✨ Personalized Learning
                    </div>
                    <h2 className="text-3xl font-bold">Find Your Knowledge Gaps</h2>
                    <p className="max-w-xl text-emerald-100">
                        Take a quick assessment to identify your weak spots. We'll create a custom study plan just for you.
                    </p>
                    <button className="btn bg-white text-emerald-900 hover:bg-emerald-50 border-none mt-2">
                        Start Assessment
                    </button>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 bg-[url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
            </div>

            <div className="grid-stats">
                <div className="card stat-card">
                    <div className="stat-icon" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Weekly Progress</h3>
                        <p className="stat-value">+12%</p>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#f97316' }}>
                        <Award size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Total Points</h3>
                        <p className="stat-value">{user.points}</p>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                        <Clock size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Study Time</h3>
                        <p className="stat-value">{user.studyTime}m</p>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon" style={{ backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>
                        <Target size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Current Rank</h3>
                        <p className="stat-value">#{user.rank}</p>
                    </div>
                </div>
            </div>

            <div className="card chart-card">
                <h3 className="mb-4">Study Activity</h3>
                <div className="chart-container" style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                cursor={{ fill: 'var(--bg-tertiary)' }}
                                contentStyle={{
                                    backgroundColor: 'var(--bg-secondary)',
                                    borderColor: 'var(--border)',
                                    color: 'var(--text-primary)',
                                    borderRadius: '8px'
                                }}
                            />
                            <Bar dataKey="hours" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
