import { useState } from 'react';
import { FaFilter, FaArrowRight } from 'react-icons/fa';
import './StudentAnnouncements.css';

const StudentAnnouncements = () => {
    // Mock Data for Announcements
    const [announcements] = useState([
        {
            id: 1,
            title: 'University Holiday Schedule Update',
            date: '2024-03-20',
            source: 'University Administration',
            type: 'General',
            description: 'Please be advised of the updated holiday schedule for the upcoming semester break. All administrative offices will be closed from March 25th to March 29th. Classes will resume on April 1st.'
        },
        {
            id: 2,
            title: 'Final Year Project Submissions Deadline',
            date: '2024-03-18',
            source: 'Computer Science Dept.',
            type: 'Departmental',
            description: 'This is a final reminder for all final year Computer Science students. The deadline for project submissions is April 15th, 2024. No extensions will be granted. Please check the portal for submission guidelines.'
        },
        {
            id: 3,
            title: 'Mid-Term Examination Timetable Released',
            date: '2024-03-15',
            source: 'Examination Cell',
            type: 'Exams',
            description: 'The timetable for the upcoming mid-term examinations has been published on the university website. Students are requested to download the schedule and report any clashes to the examination cell immediately.'
        },
        {
            id: 4,
            title: 'Annual Tech Fest "Innovate 2024" Registration Open',
            date: '2024-03-12',
            source: 'Student Council',
            type: 'Events',
            description: 'Get ready for Innovate 2024! Registrations are now open for all coding competitions, workshops, and seminars. Visit the official event page to register and view the full schedule.'
        }
    ]);

    const getBadgeClass = (type) => {
        switch (type) {
            case 'General': return 'badge-general';
            case 'Departmental': return 'badge-departmental';
            case 'Exams': return 'badge-exams';
            case 'Events': return 'badge-events';
            default: return 'badge-default';
        }
    };

    return (
        <div className="announcements-container">
            {/* Header */}
            <div className="announcements-header-section">
                <h1 className="announcements-page-title">Announcements</h1>
                <p className="announcements-page-subtitle">Stay updated with the latest news and announcements.</p>
            </div>

            {/* Filters */}
            <div className="announcements-filters-card">
                <div className="filter-group">
                    <label>Announcement Type</label>
                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>All Types</option>
                            <option>General</option>
                            <option>Departmental</option>
                            <option>Exams</option>
                            <option>Events</option>
                        </select>
                    </div>
                </div>

                <div className="filter-group">
                    <label>Date Posted</label>
                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>Any Time</option>
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                </div>

                <div className="filter-actions">
                    <button className="btn-apply-filters">
                        <FaFilter style={{ marginRight: '8px' }} /> Apply Filters
                    </button>
                </div>
            </div>

            {/* Announcements List */}
            <div className="announcements-list">
                {announcements.map((item) => (
                    <div key={item.id} className="announcement-card">
                        <div className="announcement-header">
                            <span className={`announcement-badge ${getBadgeClass(item.type)}`}>
                                {item.type}
                            </span>
                            <button className="btn-read-more">
                                <FaArrowRight /> Read More
                            </button>
                        </div>

                        <h3 className="announcement-title">{item.title}</h3>

                        <div className="announcement-meta">
                            <span className="meta-label">Source:</span> {item.source} • <span className="meta-label">Date:</span> {item.date}
                        </div>

                        <p className="announcement-desc">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentAnnouncements;
