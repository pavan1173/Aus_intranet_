import { useState } from 'react';
import './render-home.css';
import img1 from '../images/11.png';
import { useNavigate } from 'react-router-dom';
import img3 from '../images/logo copy.jpg';
import changePwdIcon from "../images/password-reset.svg";
import logoutIcon from "../images/logout.svg";

import userIcon from "../images/user-icon.svg";


function Home() {
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [changePasswordData, setChangePasswordData] = useState({
        currentPassword: '',
        newPassword: '',
    });
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const email = sessionStorage.getItem('userEmail');
    const subRole = sessionStorage.getItem('usersubRole');
    const name = sessionStorage.getItem('username');

    const validatePassword = (password) => {
        const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        return passwordPattern.test(password);
    };

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/');
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setErrorMessage(''); // Clear previous error
        if (!validatePassword(changePasswordData.newPassword)) {
            setErrorMessage("New password must be at least 8 characters long, include letters, numbers, and special characters.");
            return;
        }
        try {
            // Simulate network request
            console.log("Mock Change Password Request:", {
                email,
                currentPassword: changePasswordData.currentPassword,
                newPassword: changePasswordData.newPassword,
            });
            alert("Password changed successfully (Mocked).");
            setChangePasswordData({ currentPassword: '', newPassword: '' });
            setShowPasswordModal(false);
        } catch (error) {
            console.error(error);
            alert('Failed to change password. Please check your current password.');
        }
    };

    return (
        <>
            <div className={showPasswordModal ? "home home-blurred" : "home"}>
                <div className="home">
                    <div className="header">
                        <img src={img1} className="aulogo" alt="AULogo" />
                        { }
                        <div className="profile-container">
                            {/* user greet section – sits left of the buttons */}
                            <div className="user-greet-container">
                                <img src={userIcon} alt="" className="user-greet-avatar" />
                                <div className="user-greet-text">
                                    <span className="user-greet-main">Hi, {name || "User"}</span>
                                    <span className="user-greet-detail">
                                        {email || subRole || "Logged in to Aditya Intranet"}
                                    </span>
                                </div>
                            </div>
                            {/* Change Password and Logout Icons */}
                            <button
                                className="header-profile-buttons"
                                onClick={() => setShowPasswordModal(true)}
                            >
                                <img src={changePwdIcon} alt="" className="header-btn-icon" />
                                Change password
                            </button>

                            <button className="header-profile-buttons" onClick={handleLogout}>
                                <img src={logoutIcon} alt="" className="header-btn-icon" />
                                Logout
                            </button>
                        </div>
                    </div>
                    <div className="banner">
                        <img src={img3} className="bannerpic" alt="Banner" />
                        <div className="banner-text">
                            WELCOME TO ADITYA UNIVERSITY INTRANET
                        </div>
                    </div>
                </div>
            </div>

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="change-password-modal">
                    <div className="modal-content">
                        <h2 className="change-password-heading">Change Password</h2>

                        <form onSubmit={handleChangePassword} className="change-password-form">
                            <div className="field-group">
                                <label htmlFor="currentPassword">Current Password</label>
                                <input
                                    type="password"
                                    id="currentPassword"
                                    className="input"
                                    value={changePasswordData.currentPassword}
                                    onChange={(e) =>
                                        setChangePasswordData({
                                            ...changePasswordData,
                                            currentPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </div>

                            <div className="field-group">
                                <label htmlFor="newPassword">New Password</label>
                                <input
                                    type="password"
                                    id="newPassword"
                                    className="input"
                                    value={changePasswordData.newPassword}
                                    onChange={(e) =>
                                        setChangePasswordData({
                                            ...changePasswordData,
                                            newPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                                {errorMessage && (
                                    <div className="error-message">{errorMessage}</div>
                                )}
                            </div>

                            <button type="submit" className="changepassword-button">
                                Change Password
                            </button>
                        </form>

                        <button
                            onClick={() => setShowPasswordModal(false)}
                            className="close-modal-button"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default Home;
