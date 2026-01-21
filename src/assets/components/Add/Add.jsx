import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaFileAlt, FaVideo, FaEye, FaTrash } from 'react-icons/fa';
import RenderHome from "../render-content/render-home";
import Sidebar from '../Sidebar/Sidebar'; // Layout wrapper
import './Add.css';

const Add = () => {
    const navigate = useNavigate();

    const [timetable] = useState([
        { code: "CS101", name: "Intro to Programming", day: "Monday", time: "10:00 - 11:00" }
    ]);
    const [uploadedMaterials, setUploadedMaterials] = useState([]);
    const [categories, setCategories] = useState([]);
    const [uploadData, setUploadData] = useState({
        title: '',
        course: '',
        category: '',
        file: null
    });

    // --- API Logic from original file ---
    const fetchFiles = async () => {
        try {
            const userRole = sessionStorage.getItem('userRole');
            const usersubRole = sessionStorage.getItem('usersubRole');
            // Fetching all pdfs for simplicity in this view, or we could filter by selected category if we added a filter dropdown
            const url = `http://localhost:5001/get-pdfs?role=${userRole}&subRole=${usersubRole}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch');
            const data = await response.json();

            // Transform data for UI
            const mapped = (data.pdfs || []).map(pdf => ({
                id: pdf._id,
                title: pdf.name,
                course: pdf.category || "General", // Use category as course proxy if course not saved
                time: "Recently", // Backend doesn't seem to send time, defaulting
                type: 'pdf', // Backend doesn't seem to send type, defaulting to pdf
                filePath: pdf.filePath
            }));
            setUploadedMaterials(mapped);
        } catch (error) {
            console.error("Error fetching files:", error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const response = await fetch(`http://localhost:5001/delete-pdf/${id}`, { method: 'DELETE' });
            if (response.ok) {
                fetchFiles();
            } else {
                alert("Failed to delete");
            }
        } catch (e) { console.error(e); }
    };

    const handleUpload = async () => {
        if (!uploadData.file || !uploadData.title || !uploadData.category) {
            alert("Please fill all fields (Title, Category, File)");
            return;
        }

        const formData = new FormData();
        formData.append('file', uploadData.file);
        formData.append('name', uploadData.title);
        formData.append('category', uploadData.category); // Using course/category
        formData.append('subCategory', 'Documents'); // Defaulting
        formData.append('user', JSON.stringify({
            username: sessionStorage.getItem('username'),
            role: sessionStorage.getItem('userRole'),
            subRole: sessionStorage.getItem('usersubRole'),
        }));

        try {
            const res = await fetch('http://localhost:5001/add-pdf', { method: 'POST', body: formData });
            if (res.ok) {
                alert("Uploaded successfully");
                setUploadData({ title: '', course: '', category: '', file: null });
                fetchFiles();
            } else {
                alert("Upload failed");
            }
        } catch (e) { console.error(e); alert("Error uploading"); }
    };

    // Populate categories (Simplified logic from original)
    useEffect(() => {
        const userRole = sessionStorage.getItem('userRole');
        // Basic categories based on role
        if (userRole === 'Faculty') {
            setCategories(['Faculty related', 'Student related', 'Teaching Material']);
        } else {
            setCategories(['General']);
        }
        fetchFiles();
    }, []);

    const handleFileDrop = (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files && files[0]) setUploadData({ ...uploadData, file: files[0] });
    };

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <div style={{ flex: 1, marginLeft: '260px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
                <RenderHome />

                <div className="add-upload-page">
                    <div className="upload-header">
                        <button className="back-btn-styled" onClick={() => navigate(-1)}>← Back</button>
                        <h1>Material & Timetable Upload</h1>
                        <p>Manage your course materials and academic schedules.</p>
                    </div>

                    <div className="upload-grid">
                        {/* Left Column */}
                        <div className="left-panel">
                            {/* Upload Card */}
                            <div className="upload-card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">Upload New Material</div>
                                        <span className="card-subtitle">Add lecture notes, presentations, or assignments.</span>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Material Title</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Lecture Notes - Week 1"
                                        value={uploadData.title}
                                        onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Category / Course</label>
                                    <select
                                        className="form-select"
                                        value={uploadData.category}
                                        onChange={(e) => setUploadData({ ...uploadData, category: e.target.value })}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((c, i) => <option key={i} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">File {uploadData.file && `- Selected: ${uploadData.file.name}`}</label>
                                    <div
                                        className="upload-area"
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={handleFileDrop}
                                        onClick={() => document.getElementById('hidden-file-input').click()}
                                    >
                                        <FaCloudUploadAlt className="upload-icon" />
                                        <p style={{ color: '#ff5722', fontWeight: '600', marginBottom: '0.5rem' }}>
                                            {uploadData.file ? "File Selected" : "Upload a file"} <span style={{ color: '#6c757d', fontWeight: '400' }}>or drag and drop</span>
                                        </p>
                                        <p style={{ fontSize: '0.8rem', color: '#adb5bd' }}>PDF, DOCX up to 10MB</p>
                                        <input
                                            type="file"
                                            id="hidden-file-input"
                                            style={{ display: 'none' }}
                                            onChange={(e) => setUploadData({ ...uploadData, file: e.target.files[0] })}
                                        />
                                    </div>
                                </div>

                                <button className="btn-upload-primary" onClick={handleUpload}>
                                    <FaCloudUploadAlt /> Upload Material
                                </button>
                            </div>

                            {/* Timetable Card */}
                            <div className="upload-card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">Current Timetable</div>
                                        <span className="card-subtitle">Academic Year: 2023-2024, Semester: Fall</span>
                                    </div>
                                    <button className="btn-minor">
                                        <FaCloudUploadAlt style={{ marginRight: '5px' }} /> Upload New
                                    </button>
                                </div>

                                <table className="timetable-table">
                                    <thead>
                                        <tr>
                                            <th>Course Code</th>
                                            <th>Course Name</th>
                                            <th>Day</th>
                                            <th>Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {timetable.map((t, i) => (
                                            <tr key={i}>
                                                <td style={{ fontWeight: '600' }}>{t.code}</td>
                                                <td>{t.name}</td>
                                                <td>{t.day}</td>
                                                <td>{t.time}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="right-panel">
                            <div className="upload-card">
                                <div className="card-header">
                                    <div className="card-title">Uploaded Materials</div>
                                </div>

                                <div className="materials-list">
                                    {uploadedMaterials.length === 0 ? <p style={{ color: '#999', textAlign: 'center' }}>No files found.</p> :
                                        uploadedMaterials.map((item) => (
                                            <div className="material-item" key={item.id}>
                                                <div className={`material-icon ${item.type === 'pdf' ? 'icon-pdf' : 'icon-video'}`}>
                                                    {item.type === 'pdf' ? <FaFileAlt /> : <FaVideo />}
                                                </div>
                                                <div className="material-info">
                                                    <div className="material-name">{item.title}</div>
                                                    <div className="material-meta">
                                                        Category: {item.course} <br />
                                                    </div>
                                                </div>
                                                <div className="material-actions">
                                                    <FaEye className="action-icon" onClick={() => window.open(`http://localhost:5001/${item.filePath}`, '_blank')} />
                                                    <FaTrash className="action-icon" onClick={() => handleDelete(item.id)} />
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Add;
