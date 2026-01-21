import { useState } from 'react';
import { FaSearch, FaFilter, FaEye } from 'react-icons/fa';
import './StudentCirculars.css';

const StudentCirculars = () => {
    // Mock Data for Circulars
    const [circulars] = useState([
        {
            id: 1,
            title: 'Regarding Mid-Term Examination Schedule',
            description: 'Please find the attached schedule for the upcoming mid-term examinations for all departments...',
            sender: 'Dr. Evelyn Reed (HOD, CSE)',
            date: '2024-03-15',
        },
        {
            id: 2,
            title: 'Guest Lecture on "Future of AI"',
            description: 'A guest lecture has been arranged on the topic "Future of Artificial Intelligence". All students are invited...',
            sender: 'Prof. Alan Grant (Faculty, CSE)',
            date: '2024-03-12',
        },
        {
            id: 3,
            title: 'Holiday Notification for University Fest',
            description: 'This is to inform all students that the university will remain closed on account of the annual fest...',
            sender: 'Administration Office',
            date: '2024-03-10',
        },
        {
            id: 4,
            title: 'Call for Submissions: Annual Tech Magazine',
            description: 'We are now accepting submissions for articles, papers, and projects for our annual tech magazine...',
            sender: 'Dr. Evelyn Reed (HOD, CSE)',
            date: '2024-03-05',
        }
    ]);

    return (
        <div className="circulars-container">
            {/* Header Section */}
            <div className="circulars-header-section">
                <h1 className="circulars-page-title">Circulars</h1>
                <p className="circulars-page-subtitle">Stay updated with the latest circulars from HODs and Faculty.</p>
            </div>

            {/* Filters Section */}
            <div className="circulars-filters-card">
                <div className="filter-group">
                    <label>Sender</label>
                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>All Senders</option>
                            <option>HOD</option>
                            <option>Faculty</option>
                            <option>Admin</option>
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
            {/* Circulars List Table/Cards */}
            <div className="circulars-list-container">
                <div className="circulars-table-header">
                    <div className="header-col col-title">CIRCULAR TITLE</div>
                    <div className="header-col col-sender">SENDER</div>
                    <div className="header-col col-date">DATE</div>
                    <div className="header-col col-actions">ACTIONS</div>
                </div>
                <div className="circulars-list">
                    {circulars.map((circular) => (
                        <div key={circular.id} className="circular-row">
                            <div className="row-col col-title">
                                <span className="row-title-text">{circular.title}</span>
                                <span className="row-desc-text">{circular.description}</span>
                            </div>
                            <div className="row-col col-sender">
                                {circular.sender}
                            </div>
                            <div className="row-col col-date">
                                {circular.date}
                            </div>
                            <div className="row-col col-actions">
                                <button className="btn-view-details">
                                    <FaEye /> View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentCirculars;
