import { useState } from 'react';
import { FaFilter, FaFilePdf, FaFilePowerpoint, FaFileAlt, FaVideo, FaEye, FaDownload } from 'react-icons/fa';
import './StudentMaterials.css';

const StudentMaterials = () => {
    // Mock Data for Materials
    const [materials] = useState([
        {
            id: 1,
            title: 'Lecture 1: Introduction to Python',
            course: 'CS101 - Introduction to Programming',
            fileType: 'pdf',
            date: '2024-03-01',
            source: 'Dr. Evelyn Reed'
        },
        {
            id: 2,
            title: 'Lab 1: Variables and Data Types',
            course: 'CS101 - Introduction to Programming',
            fileType: 'video',
            date: '2024-03-05',
            source: 'Dr. Evelyn Reed'
        },
        {
            id: 3,
            title: 'Mid-Term Exam Study Guide',
            course: 'CS101 - Introduction to Programming',
            fileType: 'pdf',
            date: '2024-03-15',
            source: 'Dr. Evelyn Reed'
        },
        {
            id: 4,
            title: 'Vector Calculus Lecture Recording',
            course: 'MA203 - Advanced Calculus',
            fileType: 'video',
            date: '2024-03-12',
            source: 'Prof. Alan Grant'
        },
        {
            id: 5,
            title: 'Lab 3: Worksheets and Solutions',
            course: 'MA203 - Advanced Calculus',
            fileType: 'pdf',
            date: '2024-03-18',
            source: 'Prof. Alan Grant'
        }
    ]);

    // Group materials by course
    const groupedMaterials = materials.reduce((acc, item) => {
        if (!acc[item.course]) {
            acc[item.course] = [];
        }
        acc[item.course].push(item);
        return acc;
    }, {});

    const getFileIcon = (type) => {
        switch (type) {
            case 'pdf': return <FaFilePdf className="file-icon pdf" />;
            case 'ppt': return <FaFilePowerpoint className="file-icon ppt" />;
            case 'video': return <FaVideo className="file-icon video" />;
            default: return <FaFileAlt className="file-icon default" />;
        }
    };

    return (
        <div className="materials-container">
            {/* Header */}
            <div className="materials-header-section">
                <h1 className="materials-page-title">Course Materials</h1>
                <p className="materials-page-subtitle">Find and download all your study materials here.</p>
            </div>

            {/* Filters */}
            <div className="materials-filters-card">
                <div className="filter-row">
                    <div className="filter-group">
                        <label>Course</label>
                        <div className="custom-select-wrapper">
                            <select className="custom-select">
                                <option>All Courses</option>
                                <option>CS101</option>
                                <option>MA203</option>
                                <option>PH100</option>
                            </select>
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>File Type</label>
                        <div className="custom-select-wrapper">
                            <select className="custom-select">
                                <option>All Types</option>
                                <option>PDF</option>
                                <option>Video</option>
                                <option>PPT</option>
                            </select>
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>Date Uploaded</label>
                        <div className="custom-select-wrapper">
                            <select className="custom-select">
                                <option>Any Time</option>
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                    </div>

                    <div className="filter-actions-mat">
                        <button className="btn-apply-filters">
                            <FaFilter style={{ marginRight: '8px' }} /> Apply Filters
                        </button>
                    </div>
                </div>

                <div className="quick-filters-row">
                    <span className="quick-filter-label">Quick Filters:</span>
                    <button className="quick-filter-chip">Exams</button>
                    <button className="quick-filter-chip">Labs</button>
                    <button className="quick-filter-chip">Assignments</button>
                    <button className="quick-filter-chip">Lecture Notes</button>
                </div>
            </div>

            {/* Materials List */}
            <div className="materials-list">
                {Object.keys(groupedMaterials).map(courseName => (
                    <div key={courseName} className="course-section">
                        <h3 className="course-header-title">{courseName}</h3>

                        <div className="materials-table-card">
                            <div className="materials-table-header">
                                <div className="mat-header-col col-mat-title">MATERIAL TITLE</div>
                                <div className="mat-header-col col-mat-source">SOURCE</div>
                                <div className="mat-header-col col-mat-date">DATE</div>
                                <div className="mat-header-col col-mat-actions">ACTIONS</div>
                            </div>

                            {groupedMaterials[courseName].map(item => (
                                <div key={item.id} className="material-row">
                                    <div className="mat-row-col col-mat-title">
                                        {getFileIcon(item.fileType)}
                                        <span className="mat-title-text">{item.title}</span>
                                    </div>
                                    <div className="mat-row-col col-mat-source">
                                        {item.source}
                                    </div>
                                    <div className="mat-row-col col-mat-date">
                                        {item.date}
                                    </div>
                                    <div className="mat-row-col col-mat-actions">
                                        <button className="btn-mat-view">
                                            <FaEye /> View
                                        </button>
                                        <button className="btn-mat-download">
                                            <FaDownload /> Download
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentMaterials;
