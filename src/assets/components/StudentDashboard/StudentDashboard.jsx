import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaHome,
    FaFileAlt,
    FaBullhorn,
    FaBook,
    FaCog,
    FaSignOutAlt,
    FaBell,
    FaSearch,
    FaArrowRight,
    FaDownload
} from 'react-icons/fa';
import './StudentDashboard.css';
import logo from "../images/11.png"; // Reusing the logo

import StudentCirculars from './StudentCirculars';
import StudentAnnouncements from './StudentAnnouncements';
import StudentMaterials from './StudentMaterials';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("Student");
    const [activeView, setActiveView] = useState('dashboard');

    // Dummy State for stats
    const [stats] = useState({
        assignments: 3,
        circulars: 2,
        reports: 1
    });

    useEffect(() => {
        // Retrieve user name if available (from session or mock login)
        const storedName = sessionStorage.getItem('username');
        if (storedName && storedName !== "undefined") setUserName(storedName);
        else setUserName("Alex Johnson");
    }, []);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/');
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    {/* Assuming logo path is correct relative to this file's final location */}
                    <img src={logo} alt="Logo" className="sidebar-logo" />
                </div>

                <nav className="sidebar-nav">
                    <div
                        className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveView('dashboard')}
                    >
                        <FaHome /> <span>Dashboard</span>
                    </div>
                    <div
                        className={`nav-item ${activeView === 'circulars' ? 'active' : ''}`}
                        onClick={() => setActiveView('circulars')}
                    >
                        <FaFileAlt /> <span>Circulars</span>
                    </div>
                    <div
                        className={`nav-item ${activeView === 'announcements' ? 'active' : ''}`}
                        onClick={() => setActiveView('announcements')}
                    >
                        <FaBullhorn /> <span>Announcements</span>
                    </div>
                    <div
                        className={`nav-item ${activeView === 'materials' ? 'active' : ''}`}
                        onClick={() => setActiveView('materials')}
                    >
                        <FaBook /> <span>Material & Timetable</span>
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div className="nav-item" onClick={() => navigate('/reset-password')}>
                        <FaCog /> <span>Settings</span>
                    </div>
                    <div className="nav-item" onClick={handleLogout}>
                        <FaSignOutAlt /> <span>Logout</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-title">
                        <h2>Student Dashboard</h2>
                    </div>

                    <div className="header-actions">
                        <div className="search-bar">
                            <FaSearch style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                            <input type="text" placeholder="Search..." />
                        </div>

                        <FaBell style={{ color: '#64748b', fontSize: '1.2rem', cursor: 'pointer' }} />

                        <div className="user-profile">
                            <img src="https://ui-avatars.com/api/?name=Alex+Johnson&background=ff6b00&color=fff" alt="User" className="avatar" />
                            <div className="user-info">
                                <h4>{userName}</h4>
                                <span>alex.j@aditya.edu</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="dashboard-content">
                    {activeView === 'dashboard' && (
                        <>
                            <div className="welcome-section">
                                <h1 className="welcome-title">Student Dashboard</h1>
                                <p className="welcome-subtitle">Welcome back, {userName.split(' ')[0]}</p>
                            </div>

                            {/* Stats Row */}
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <span className="stat-header">Upcoming Assignments</span>
                                    <span className="stat-value">{stats.assignments}</span>
                                </div>
                                <div className="stat-card">
                                    <span className="stat-header">New Circulars</span>
                                    <span className="stat-value">{stats.circulars}</span>
                                </div>
                                <div className="stat-card">
                                    <span className="stat-header">Pending Lab Reports</span>
                                    <span className="stat-value">{stats.reports}</span>
                                </div>
                            </div>

                            {/* Content Grid */}
                            <div className="content-grid">
                                {/* Left Column */}
                                <div className="left-column">
                                    <div className="content-card">
                                        <span className="card-title">Recent Circulars</span>

                                        <div className="circular-item">
                                            <span className="circular-title">Mid-Term Exam Schedule Revision</span>
                                            <span className="circular-meta">From: HOD, Computer Science - Published: 1 day ago</span>
                                        </div>
                                        <div className="circular-item">
                                            <span className="circular-title">Guest Lecture on AI & Ethics</span>
                                            <span className="circular-meta">From: Faculty, AI Department - Published: 3 days ago</span>
                                        </div>
                                        <div className="circular-item">
                                            <span className="circular-title">Industrial Visit Registration</span>
                                            <span className="circular-meta">From: HOD, Mechanical Engineering - Published: 5 days ago</span>
                                        </div>
                                    </div>

                                    <div className="content-card" style={{ marginTop: '30px' }}>
                                        <span className="card-title">Announcements</span>

                                        <div className="announcement-item">
                                            <div className="ann-title">Annual Sports Fest "Velocity 2024"</div>
                                            <div className="ann-meta">From: Student Affairs Council - Published: 2 days ago</div>
                                        </div>
                                        <div className="announcement-item">
                                            <div className="ann-title">Library Hours Extended for Exams</div>
                                            <div className="ann-meta">From: University Administration - Published: 1 week ago</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="right-column">
                                    <div className="content-card action-card">
                                        <span className="card-title">Material & Timetable</span>
                                        <p className="action-desc">
                                            Quick access to your course materials, class schedules, and exam details.
                                        </p>

                                        <button
                                            className="btn-primary-action"
                                            onClick={() => setActiveView('materials')}
                                        >
                                            View My Timetable <FaArrowRight />
                                        </button>

                                        <button
                                            className="btn-secondary-action"
                                            onClick={() => setActiveView('materials')}
                                        >
                                            Download Course Material <FaDownload />
                                        </button>

                                        <div className="quick-filters">
                                            <span className="filter-chip">Exam Schedules</span>
                                            <span className="filter-chip">Lab Timings</span>
                                            <span className="filter-chip">Assignments</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeView === 'circulars' && <StudentCirculars />}
                    {activeView === 'announcements' && <StudentAnnouncements />}
                    {activeView === 'materials' && <StudentMaterials />}
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
