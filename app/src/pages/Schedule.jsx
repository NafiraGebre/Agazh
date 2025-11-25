import React, { useState } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';

const Schedule = () => {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Review Periodic Table', completed: true, time: '10:00 AM' },
        { id: 2, text: 'Practice Stoichiometry', completed: false, time: '2:00 PM' },
        { id: 3, text: 'Take Chemistry Quiz', completed: false, time: '4:00 PM' },
    ]);
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, time: 'Anytime' }]);
        setNewTask('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Study Schedule</h2>

            <div className="card mb-6">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        placeholder="Add a new task..."
                        className="flex-1 bg-bg-primary border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-accent"
                    />
                    <button onClick={addTask} className="btn btn-primary rounded-lg">
                        <Plus size={20} />
                        Add
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-3">
                {tasks.map(task => (
                    <div key={task.id} className={`card p-4 flex items-center gap-4 ${task.completed ? 'opacity-60' : ''}`}>
                        <button
                            onClick={() => toggleTask(task.id)}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-accent border-accent text-white' : 'border-text-secondary'
                                }`}
                        >
                            {task.completed && <Check size={14} />}
                        </button>
                        <div className="flex-1">
                            <p className={`font-medium ${task.completed ? 'line-through text-text-secondary' : ''}`}>{task.text}</p>
                            <p className="text-xs text-text-secondary">{task.time}</p>
                        </div>
                        <button onClick={() => deleteTask(task.id)} className="text-text-secondary hover:text-red-500">
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Schedule;
