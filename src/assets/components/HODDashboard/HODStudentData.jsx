import { useState } from 'react';
import { FaFilter, FaPlus, FaEye, FaDownload, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './HODStudentData.css';

const HODStudentData = () => {
    // Mock Data for Student Records
    const [studentData, setStudentData] = useState([
        {
            id: 1,
            studentId: 'AU2023CSE101',
            studentName: 'Rohan Sharma',
            dataType: 'Assignment 1 - Algo',
            submissionDate: '2023-10-25'
        },
        {
            id: 2,
            studentId: 'AU2023ECE102',
            studentName: 'Priya Verma',
            dataType: 'Project Proposal',
            submissionDate: '2023-10-24'
        },
        {
            id: 3,
            studentId: 'AU2023CSE105',
            studentName: 'Anjali Mehta',
            dataType: 'Student Profile Update',
            submissionDate: '2023-10-22'
        },
        {
            id: 4,
            studentId: 'AU2023MECH308',
            studentName: 'Vikram Singh',
            dataType: 'Internship Report',
            submissionDate: '2023-10-20'
        },
        {
            id: 5,
            studentId: 'AU2023CSE110',
            studentName: 'Sameer Khan',
            dataType: 'Project Synopsis',
            submissionDate: '2023-10-19'
        }
    ]);

    return (
        <div className="hod-data-container">
            {/* Header Section */}
            <div className="hod-data-header">
                <h1 className="page-title">Student Data</h1>
                <p className="page-subtitle">Browse and manage all submitted student data and documents.</p>
            </div>

            {/* Controls Row */}
            <div className="hod-data-controls">
                <div className="data-filters">
                    <div className="custom-select-wrapper">
                        <select className="custom-select">
                            <option>All Data Types</option>
                            <option>Assignments</option>
                            <option>Projects</option>
                            <option>Reports</option>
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
                    <div className="col-id">Student ID</div>
                    <div className="col-name">Student Name</div>
                    <div className="col-type">Data Type</div>
                    <div className="col-date">Submission Date</div>
                    <div className="col-actions">Actions</div>
                </div>

                {studentData.map((record) => (
                    <div key={record.id} className="data-table-row">
                        <div className="col-id cell-text-bold">{record.studentId}</div>
                        <div className="col-name cell-text">{record.studentName}</div>
                        <div className="col-type cell-text">{record.dataType}</div>
                        <div className="col-date cell-text-light">{record.submissionDate}</div>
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
                    <span className="showing-text">Showing 1 to 5 of 25 results</span>
                    <div className="pagination-controls">
                        <button className="btn-page" disabled>Previous</button>
                        <button className="btn-page">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HODStudentData;
