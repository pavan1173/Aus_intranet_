import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaHome, FaUserGraduate, FaChalkboardTeacher, FaUserPlus,
    FaBullhorn, FaAward, FaCog, FaSignOutAlt, FaSearch, FaBell
} from 'react-icons/fa';
import HODStudentData from './HODStudentData';
import HODFacultyData from './HODFacultyData';
import './HODDashboard.css';
import logo from "../images/11.png";

const HODDashboard = () => {
    const navigate = useNavigate();
    const [activeView, setActiveView] = useState('dashboard');
    const [userName, setUserName] = useState("Dr. Samuel Carter");

    useEffect(() => {
        const storedName = sessionStorage.getItem('username');
        if (storedName && storedName !== "undefined") setUserName(storedName);
    }, []);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/');
    };

    return (
        <div className="hod-layout">
            {/* Sidebar */}
            <aside className="hod-sidebar">
                <div className="sidebar-header">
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
                        className={`nav-item ${activeView === 'student-data' ? 'active' : ''}`}
                        onClick={() => setActiveView('student-data')}
                    >
                        <FaUserGraduate /> <span>Student Data</span>
                    </div>
                    <div
                        className={`nav-item ${activeView === 'faculty-data' ? 'active' : ''}`}
                        onClick={() => setActiveView('faculty-data')}
                    >
                        <FaChalkboardTeacher /> <span>Faculty Data</span>
                    </div>
                    <div className="nav-item">
                        <FaUserPlus /> <span>Student Registrations</span>
                    </div>
                    <div className="nav-item">
                        <FaBullhorn /> <span>Send Announcements</span>
                    </div>
                    <div className="nav-item">
                        <FaAward /> <span>Department Achievements</span>
                    </div>
                    <div className="nav-item">
                        <FaAward /> <span>HOD's Achievements</span>
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div className="nav-item"><FaCog /> <span>Settings</span></div>
                    <div className="nav-item" onClick={handleLogout}><FaSignOutAlt /> <span>Logout</span></div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="hod-main">
                {/* Header */}
                <header className="hod-header">
                    <div className="header-left">
                        <h2>
                            {activeView === 'dashboard' ? "HOD's Dashboard" :
                                activeView === 'student-data' ? "Student Data" :
                                    activeView === 'faculty-data' ? "Faculty Data" : "Dashboard"}
                        </h2>
                    </div>
                    <div className="header-right">
                        <div className="search-bar">
                            <FaSearch className="search-icon" />
                            <input type="text" placeholder={activeView === 'dashboard' ? "Search..." : "Search by student or data..."} />
                        </div>
                        <FaBell className="notif-icon" />
                        <div className="user-profile">
                            <img src="https://ui-avatars.com/api/?name=Samuel+Carter&background=ff6b00&color=fff" alt="Profile" />
                            <div className="user-info">
                                <span className="name">{userName}</span>
                                <span className="email">samuel.c@aditya.edu</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="hod-content">
                    {activeView === 'dashboard' && (
                        <>
                            <div className="welcome-banner">
                                <h1>HOD's Dashboard</h1>
                                <p>Welcome back, {userName}</p>
                            </div>

                            {/* Stats Row */}
                            <div className="stats-row">
                                <div className="stat-card">
                                    <h3>Pending Registrations</h3>
                                    <div className="stat-number">15</div>
                                </div>
                                <div className="stat-card">
                                    <h3>Faculty Achievements</h3>
                                    <div className="stat-number">28</div>
                                </div>
                                <div className="stat-card">
                                    <h3>Department Achievements</h3>
                                    <div className="stat-number">5</div>
                                </div>
                            </div>

                            <div className="dashboard-grid">
                                {/* Left Col */}
                                <div className="grid-left">
                                    {/* Student Registrations Widget */}
                                    <div className="widget-card">
                                        <div className="widget-header">
                                            <h3>Student Registrations</h3>
                                            <button className="btn-view-all">View All</button>
                                        </div>

                                        <div className="reg-list-item">
                                            <div className="reg-info">
                                                <span className="reg-name">Rohan Sharma - B.Tech CSE</span>
                                                <span className="reg-time">Submitted: 1 day ago</span>
                                            </div>
                                            <div className="reg-actions">
                                                <button className="btn-approve">Approve</button>
                                                <button className="btn-reject">Reject</button>
                                            </div>
                                        </div>

                                        <div className="reg-list-item">
                                            <div className="reg-info">
                                                <span className="reg-name">Priya Verma - B.Tech ECE</span>
                                                <span className="reg-time">Submitted: 3 days ago</span>
                                            </div>
                                            <div className="reg-actions">
                                                <button className="btn-approve">Approve</button>
                                                <button className="btn-reject">Reject</button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recent Faculty Achievements */}
                                    <div className="widget-card">
                                        <div className="widget-header">
                                            <h3>Recent Faculty Achievements</h3>
                                        </div>

                                        <div className="ach-item">
                                            <span className="ach-title">Dr. Evelyn Reed - NPTL Certificate</span>
                                            <span className="ach-status">Status: Approved - Logged: 2 weeks ago</span>
                                        </div>
                                        <div className="ach-item">
                                            <span className="ach-title">Dr. Arjun Desai - FDP on AI</span>
                                            <span className="ach-status">Status: Approved - Logged: 1 month ago</span>
                                        </div>
                                    </div>

                                    {/* Announcements Widget */}
                                    <div className="widget-card">
                                        <div className="widget-header">
                                            <h3>Announcements & Circulars</h3>
                                        </div>
                                        <div className="ann-item">
                                            <span className="ann-title">Department Meeting: Course Outcomes Review</span>
                                            <span className="ann-meta">From: Your Office - Published: 1 day ago</span>
                                        </div>
                                        <div className="ann-item">
                                            <span className="ann-title">Faculty Meeting for Upcoming NAAC Visit</span>
                                            <span className="ann-meta">From: Dean's Office - Published: 2 days ago</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Col */}
                                <div className="grid-right">
                                    <div className="widget-card quick-actions-card">
                                        <h3>Quick Actions</h3>
                                        <p>Manage department data, achievements, and communications.</p>

                                        <button className="btn-quick-action orange">
                                            Send Announcement <FaBullhorn />
                                        </button>
                                        <button className="btn-quick-action outline">
                                            Upload Dept. Achievement
                                        </button>

                                        <div className="data-views-list">
                                            <h4>Data Views</h4>
                                            <button className="btn-link" onClick={() => setActiveView('student-data')}>View Student Data</button>
                                            <button className="btn-link" onClick={() => setActiveView('faculty-data')}>View Faculty Data</button>
                                            <button className="btn-link">My Achievements</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeView === 'student-data' && <HODStudentData />}
                    {activeView === 'faculty-data' && <HODFacultyData />}
                </div>
            </main>
        </div>
    );
};

export default HODDashboard;
