import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaThLarge, FaFolder, FaBullhorn, FaChevronDown, FaChevronRight, FaCloudUploadAlt } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const [openMenus, setOpenMenus] = useState({});

    const toggleMenu = (menu) => {
        setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Menu</h2>
            </div>

            <ul className="sidebar-menu">
                <li onClick={() => navigate('/faculty-dashboard')}>
                    <FaThLarge className="menu-icon" /> Dashboard
                </li>
                <li onClick={() => navigate('/my-data')}>
                    <FaFolder className="menu-icon" /> My Data
                </li>
                <li onClick={() => navigate('/send-announcement')}>
                    <FaBullhorn className="menu-icon" /> Send Announcements
                </li>
                <li onClick={() => navigate('/add-file')}>
                    <FaCloudUploadAlt className="menu-icon" /> Upload Materials
                </li>

                {/* Collapsible Section Example */}
                <li className={`has-submenu ${openMenus['university'] ? 'open' : ''}`} onClick={() => toggleMenu('university')}>
                    <div className="menu-item-content">
                        <span><FaFolder className="menu-icon" /> University related</span>
                        {openMenus['university'] ? <FaChevronDown className="arrow" /> : <FaChevronRight className="arrow" />}
                    </div>
                </li>
                {openMenus['university'] && (
                    <ul className="submenu">
                        <li>Documents</li>
                        <li onClick={() => navigate('/announcements')}>Announcements</li>
                    </ul>
                )}

                {/* Repeat for other sections like Dean's, HOD's etc. as seen in image */}
            </ul>
        </div>
    );
};

export default Sidebar;
