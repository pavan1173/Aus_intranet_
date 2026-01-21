import { useState } from 'react';
import { FaCloudUploadAlt, FaEye, FaTrash, FaPlus, FaFilter } from 'react-icons/fa';
import Sidebar from '../Sidebar/Sidebar'; // Layout wrapper
import RenderHome from "../render-content/render-home";
import './MyData.css';

const MyData = () => {
    // Mock Data
    const [achievements, setAchievements] = useState([
        { id: 1, type: 'Publication', title: 'The Future of Quantum Computing', date: '2023-10-22', status: 'Verified' }
    ]);

    const [formState, setFormState] = useState({
        type: '',
        title: '',
        date: '',
        description: '',
        file: null
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFormState(prev => ({ ...prev, file: e.target.files[0] }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formState.type || !formState.title || !formState.date) {
            alert("Please fill in all required fields.");
            return;
        }

        const newAchievement = {
            id: achievements.length + 1,
            type: formState.type,
            title: formState.title,
            date: formState.date,
            status: 'Pending' // Default status
        };

        setAchievements(prev => [newAchievement, ...prev]);
        setFormState({
            type: '',
            title: '',
            date: '',
            description: '',
            file: null
        });
        alert("Achievement Submitted for Review!");
    };

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'verified': return 'status-verified';
            case 'pending': return 'status-pending';
            case 'rejected': return 'status-rejected';
            default: return '';
        }
    };

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <div style={{ flex: 1, marginLeft: '260px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
                <RenderHome />

                <div className="my-data-page">
                    <div className="page-header">
                        <h1>Faculty Achievements</h1>
                        <p>Showcase your professional accomplishments and contributions.</p>
                    </div>
                    <div className="data-grid">
                        {/* Left Column: Form */}
                        <div className="form-column">
                            <div className="data-card">
                                <h2 className="card-title">Add New Achievement</h2>
                                <p className="card-subtitle">Upload your certificates, publications, .</p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Achievement Type</label>
                                        <select
                                            name="type"
                                            className="form-select"
                                            value={formState.type}
                                            onChange={handleInputChange}
                                        >
                                            <option value="">Select type</option>
                                            <option value="Publication">Publication</option>
                                            <option value="FDP">FDP</option>
                                            <option value="NPTL Certificate">NPTL Certificate</option>
                                            <option value="Workshop">Workshop</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Title</label>
                                        <input
                                            type="text"
                                            name="title"
                                            className="form-input"
                                            placeholder="e.g., AI in Modern Education"
                                            value={formState.title}
                                            onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Date of Achievement</label>
                                        <input
                                            type="date"
                                            name="date"
                                            className="form-input"
                                            value={formState.date}
                                            onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Description</label>
                                        <textarea
                                            name="description"
                                            className="form-textarea"
                                            placeholder="Briefly describe your achievement..."
                                            value={formState.description}
                                            onChange={handleInputChange}
                                        ></textarea>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Supporting Document</label>
                                        <div
                                            className="file-upload-area"
                                            onClick={() => document.getElementById('achievement-file').click()}
                                        >
                                            {formState.file ? (
                                                <div className="file-selected">
                                                    <FaCloudUploadAlt className="upload-icon-small" />
                                                    <span>{formState.file.name}</span>
                                                </div>
                                            ) : (
                                                <>
                                                    <FaCloudUploadAlt className="upload-icon-large" />
                                                    <p><strong>Upload a file</strong> or drag and drop</p>
                                                    <span className="file-hint">PDF, JPG, PNG up to 5MB</span>
                                                </>
                                            )}
                                            <input
                                                type="file"
                                                id="achievement-file"
                                                hidden
                                                onChange={handleFileChange}
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="submit-btn">
                                        <FaPlus style={{ marginRight: '8px' }} /> Submit Achievement
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Right Column: List */}
                        <div className="list-column">
                            <div className="data-card">
                                <div className="card-header-row">
                                    <h2 className="card-title">My Achievements</h2>
                                    <button className="filter-plain-btn">
                                        <FaFilter style={{ marginRight: '6px' }} /> Filter
                                    </button>
                                </div>

                                <div className="achievements-table-container">
                                    <table className="achievements-table">
                                        <thead>
                                            <tr>
                                                <th>TYPE</th>
                                                <th>TITLE</th>
                                                <th>DATE</th>
                                                <th>STATUS</th>
                                                <th>ACTIONS</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {achievements.map((item) => (
                                                <tr key={item.id}>
                                                    <td className="cell-type">{item.type}</td>
                                                    <td className="cell-title">{item.title}</td>
                                                    <td className="cell-date">{item.date}</td>
                                                    <td>
                                                        <span className={`status-badge ${getStatusClass(item.status)}`}>
                                                            <span className="dot"></span> {item.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="actions-cell">
                                                            <FaEye className="action-icon" />
                                                            <FaTrash className="action-icon" />
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyData;
