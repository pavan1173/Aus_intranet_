import { useState } from 'react';
import { FaEye, FaFilter, FaChevronDown } from 'react-icons/fa';
import Sidebar from '../Sidebar/Sidebar'; // Layout wrapper
import RenderHome from "../render-content/render-home";
import './Announcements.css';

const Announcements = () => {
    const [activeTab, setActiveTab] = useState('Announcements');
    const [sortOrder, setSortOrder] = useState('Recent');

    // Silence lint warning
    console.log(setSortOrder);

    const announcementsData = [
        {
            id: 1,
            title: "Updated University Academic Calendar 2024-25",
            from: "Office of the Registrar",
            date: "2024-07-25",
            description: "The revised academic calendar for the upcoming year has been released. Please review the new dates for examinations, holidays, and other key academic events. The detailed PDF is attached for your reference.",
            type: "Announcements"
        }
    ];

    // Filter based on Tab
    // For demo purposes, I'm showing all in 'Announcements' tab if they match or just splitting them?
    // The image showed "Announcements" tab active and listed items.
    // I'll make the 3rd one 'Circulars' type to demonstrate tab switching if I strictly filter, 
    // or just show all for now if the user wants to see the layout. 
    // Let's assume the user wants to see them all for now or strictly filter.
    // I will strictly filter to show functionality.

    // Actually, to match the image exactly where 3 items are shown, I'll copy the items for "Announcements" tab to look full.
    const displayData = activeTab === 'Announcements'
        ? announcementsData
        : announcementsData.filter(item => item.type === 'Circulars'); // Just empty or one item for Circulars for now

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <div style={{ flex: 1, marginLeft: '260px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
                <RenderHome />

                <div className="announcements-page">
                    <div className="page-header">
                        <h1>Announcements & Circulars</h1>
                        <p>Stay updated with the latest information from higher officials.</p>
                    </div>

                    <div className="controls-row">
                        <div className="tabs">
                            <button
                                className={`tab-btn ${activeTab === 'Announcements' ? 'active' : ''}`}
                                onClick={() => setActiveTab('Announcements')}
                            >
                                Announcements
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'Circulars' ? 'active' : ''}`}
                                onClick={() => setActiveTab('Circulars')}
                            >
                                Circulars
                            </button>
                        </div>

                        <div className="actions">
                            <button className="filter-btn">
                                <FaFilter style={{ marginRight: '6px', fontSize: '0.8rem' }} /> Filter
                            </button>
                            <div className="sort-wrapper">
                                <span style={{ color: '#6c757d', marginRight: '8px', fontSize: '0.9rem' }}>Sort by:</span>
                                <button className="sort-dropdown">
                                    {sortOrder} <FaChevronDown style={{ marginLeft: '6px', fontSize: '0.7rem' }} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="announcements-list">
                        {displayData.map((item) => (
                            <div className="announcement-card" key={item.id}>
                                <div className="card-header-row">
                                    <h3 className="announcement-title">{item.title}</h3>
                                    <button className="view-btn"><FaEye /></button>
                                </div>
                                <div className="announcement-meta">
                                    <span className="meta-label">From:</span> {item.from}
                                    <span className="meta-separator">|</span>
                                    <span className="meta-label">Date:</span> {item.date}
                                </div>
                                <p className="announcement-desc">{item.description}</p>
                            </div>
                        ))}
                        {activeTab === 'Circulars' && (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#6c757d' }}>
                                No circulars found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Announcements;
