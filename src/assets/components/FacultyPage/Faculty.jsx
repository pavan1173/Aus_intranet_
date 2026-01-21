import Sidebar from '../Sidebar/Sidebar';
import { Link } from 'react-router-dom';
import RenderHome from "../render-content/render-home";
import './Faculty.css';

function Faculty() {
    const userName = sessionStorage.getItem('username') || "Dr. Reed";

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <div style={{ flex: 1, marginLeft: '260px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
                <RenderHome />
                <div className="faculty-dashboard">
                    <div className="dashboard-header">
                        <h1>Faculty Dashboard</h1>
                        <p>Welcome back, {userName}</p>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-title">Courses Assigned</div>
                            <div className="stat-value">4</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-title">Achievements Logged</div>
                            <div className="stat-value">12</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-title">Unread Circulars</div>
                            <div className="stat-value">3</div>
                        </div>
                    </div>

                    <div className="content-grid">
                        <div className="left-column">
                            <div className="dashboard-section">
                                <h2 className="section-title">Faculty Achievements</h2>

                                <div className="achievement-item">
                                    <div className="achievement-title">NPTL Certificate in &quot;Advanced Data Structures&quot;</div>
                                    <div className="achievement-meta">Status: Approved - Logged: 2 weeks ago</div>
                                </div>
                            </div>

                            <div className="dashboard-section">
                                <h2 className="section-title">Announcements & Circulars</h2>

                                <div className="achievement-item">
                                    <div className="achievement-title">Faculty Meeting for Upcoming NAAC Visit</div>
                                    <div className="achievement-meta">From: Dean&apos;s Office - Published: 2 days ago</div>
                                </div>
                            </div>
                        </div>

                        <div className="right-column">
                            <div className="dashboard-section">
                                <h2 className="section-title">Teaching Material & Timetable</h2>
                                <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                    Quick access to upload course materials and manage your class schedules.
                                </p>

                                <Link to="/add-file" style={{ textDecoration: 'none' }}>
                                    <button className="action-btn btn-primary">
                                        Upload Material
                                        <span>↑</span>
                                    </button>
                                </Link>

                                <Link to="/add-file" style={{ textDecoration: 'none' }}>
                                    <button className="action-btn btn-outline">
                                        Upload Timetable
                                        <span>→</span>
                                    </button>
                                </Link>

                                <h3 style={{ fontSize: '1rem', marginTop: '2rem', marginBottom: '1rem' }}>Quick Actions</h3>
                                <div className="quick-tags">
                                    <button className="tag-btn">View Timetable</button>
                                    <button className="tag-btn">View Materials</button>
                                    <button className="tag-btn tag-gray">Log Achievement</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Faculty;
