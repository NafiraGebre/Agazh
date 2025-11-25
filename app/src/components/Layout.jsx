import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Bell } from 'lucide-react';

const Layout = () => {
    const { theme, toggleTheme, user } = useApp();

    return (
        <div className="app-container">
            <div className="grid-bg" />
            <Sidebar />

            <main className="main-content">
                <header className="top-bar">
                    <div className="user-info">
                        <h2 className="page-title">Dashboard</h2>
                    </div>

                    <div className="top-actions">
                        <div className="stats-pill">
                            <span className="stat-item">🔥 {user.streak}</span>
                            <span className="stat-item">⭐ {user.points}</span>
                        </div>

                        <button className="btn-icon btn-ghost">
                            <Bell size={20} />
                        </button>

                        <button onClick={toggleTheme} className="theme-toggle btn-icon btn-ghost">
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>

                        <div className="avatar">
                            {user.name[0]}
                        </div>
                    </div>
                </header>

                <div className="content-area">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
