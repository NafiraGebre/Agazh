import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calendar, Calculator, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: BookOpen, label: 'My Subjects', path: '/subjects' },
        { icon: Calendar, label: 'Schedule', path: '/schedule' },
        { icon: Calculator, label: 'Tools', path: '/tools' },
    ];

    return (
        <aside className="sidebar">
            <div className="logo-container">
                <div className="logo-icon">A</div>
                <h1 className="logo-text">Agazh</h1>
            </div>

            <nav className="nav-menu">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item btn-ghost">
                    <Settings size={20} />
                    <span>Settings</span>
                </button>
                <button className="nav-item btn-ghost">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
