import { useState } from 'react';
import { FaPlus, FaEye, FaDownload } from 'react-icons/fa';
import './HODFacultyData.css';

const HODFacultyData = () => {
    // Mock Data for Faculty Records
    const [facultyData] = useState([
        {
            id: 1,
            facultyId: 'AUFCSE201',
            facultyName: 'Dr. Priya Sharma',
            dataType: 'DS Algo - Lecture Notes',
            uploadDate: '2023-10-25'
        },
        {
            id: 2,
            facultyId: 'AUFECE202',
            facultyName: 'Prof. Rajesh Kumar',
            dataType: 'Timetable - Fall 2023',
            uploadDate: '2023-10-24'
        },
        {
            id: 3,
            facultyId: 'AUFCSE205',
            facultyName: 'Dr. Anjali Singh',
            dataType: 'AI Research Paper',
            uploadDate: '2023-10-22'
        },
        {
            id: 4,
            facultyId: 'AUFMECH208',
            facultyName: 'Prof. Vikram Rathore',
            dataType: 'Mechanical Lab Manual',
            uploadDate: '2023-10-20'
        },
        {
            id: 5,
            facultyId: 'AUFCSE210',
            facultyName: 'Dr. Sameera Khan',
            dataType: 'Professional Dev. Certificate',
            uploadDate: '2023-10-19'
        }
    ]);

    return (
        <div className="hod-data-container">
            {/* Header Section */}
            <div className="hod-data-header">
                <h1 className="page-title">Faculty Data</h1>
                <p className="page-subtitle">Browse and manage all submitted faculty data and documents.</p>
            </div>

            {/* Controls Row */}
            <div className="hod-data-controls">
                <div className="data-filters">
                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>All Data Types</option>
                            <option>Lecture Notes</option>
                            <option>Timetables</option>
                            <option>Research Papers</option>
                        </select>
                    </div>

                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>All Departments</option>
                            <option>CSE</option>
                            <option>ECE</option>
                            <option>MECH</option>
                        </select>
                    </div>
                </div>

                <button className="btn-add-record">
                    <FaPlus /> Add New Record
                </button>
            </div>

            {/* Data Table */}
            <div className="data-table-card">
                <div className="data-table-header">
                    <div className="col-id">Faculty ID</div>
                    <div className="col-name">Faculty Name</div>
                    <div className="col-type">Data Type</div>
                    <div className="col-date">Upload Date</div>
                    <div className="col-actions">Actions</div>
                </div>

                {facultyData.map((record) => (
                    <div key={record.id} className="data-table-row">
                        <div className="col-id cell-text-bold">{record.facultyId}</div>
                        <div className="col-name cell-text">{record.facultyName}</div>
                        <div className="col-type cell-text">{record.dataType}</div>
                        <div className="col-date cell-text-light">{record.uploadDate}</div>
                        <div className="col-actions action-buttons">
                            <button className="btn-action-view">
                                <FaEye /> View
                            </button>
                            <button className="btn-action-download">
                                <FaDownload /> Download
                            </button>
                        </div>
                    </div>
                ))}

                {/* Pagination */}
                <div className="table-footer">
                    <span className="showing-text">Showing 1 to 5 of 32 results</span>
                    <div className="pagination-controls">
                        <button className="btn-page" disabled>Previous</button>
                        <button className="btn-page">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HODFacultyData;
