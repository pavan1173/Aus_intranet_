import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import logo from "../images/11.png"; // adjust relative path if needed


import './LoginForm.css';


const LoginForm = ({ setIsLoggedIn, setUserRole, setUsersubRole }) => {
    const [isRegistering, setIsRegistering] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        institutionId: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: '',
        subRole: '',
        campus: '',
    });
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
        const role = sessionStorage.getItem('userRole');
        // const subRole = sessionStorage.getItem('usersubRole');

        if (isLoggedIn) {
            setIsLoggedIn(true);
            if (role === 'Student') navigate('/student-dashboard');
            else navigate('/faculty-dashboard');
        }

        document.body.classList.add('login-page');
        return () => {
            document.body.classList.remove('login-page');
        };
    }, [navigate, setIsLoggedIn]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrorMessage('');
    };

    const validatePassword = (password) => {
        const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        return passwordPattern.test(password);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isRegistering) {
            // Registration logic (Mocked)
            if (formData.password !== formData.confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            if (!validatePassword(formData.password)) {
                alert(
                    'Password must be 8 characters include letters, numbers, and special characters.'
                );
                return;
            }

            // Simulate successful registration
            console.log("Mock Registration Payload:", formData);
            alert("Registration successful (Mocked)!");

            setFormData({
                username: '',
                institutionId: '',
                email: '',
                password: '',
                confirmPassword: '',
                role: '',
                subRole: '',
                campus: '',
            });

            setIsRegistering(false);
        }

        else {
            // Login logic (Mocked)
            try {
                // Simulate checking credentials
                console.log("Mock Login Credentials:", formData.email, formData.password);

                // MOCK USER DATA
                const mockUser = {
                    email: formData.email,
                    username: "Mock Faculty",
                    role: formData.role || "Faculty",
                    subRole: formData.subRole || "IT"
                };

                // For the purpose of this request, we'll try to determine role from email or just default to what the user creates? 
                // Since this is a login form, usually we get role from DB. 
                // Let's create a better mock experience:

                let roleToUse = formData.role || 'Faculty';
                let subRoleToUse = formData.subRole || '';

                // Override with session storage if needed, or just set it.
                // Actually, let's just assume success and set some defaults.

                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('userEmail', mockUser.email);
                sessionStorage.setItem('userRole', roleToUse);
                sessionStorage.setItem('usersubRole', subRoleToUse);
                sessionStorage.setItem('username', mockUser.username);

                setIsLoggedIn(true);
                setUserRole(roleToUse);
                setUsersubRole(subRoleToUse);


                if (roleToUse === 'Student') {
                    navigate('/student-dashboard');
                } else if (roleToUse === 'HOD') {
                    navigate('/hod-dashboard');
                } else {
                    navigate('/faculty-dashboard');
                }
            } catch (error) {
                console.error(error);
                setErrorMessage('Invalid credentials (Mocked).');
            }
        }
    };

    const renderSubRoleOptions = () => {
        if (formData.role === 'Officers') {
            return (
                <div className="subrolecss">
                    <label htmlFor="subRole">Position:</label>
                    <select
                        id="subRole"
                        name="subRole"
                        value={formData.subRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Position</option>
                        <option value="DyPC">DyPC</option>
                        <option value="VC">VC</option>
                        <option value="ProVC">ProVC</option>
                        <option value="Registrar">Registrar</option>
                    </select>
                </div>
            );
        }
        if (formData.role === 'Dean') {
            return (
                <div className="subrolecss">
                    <label htmlFor="subRole">Department:</label>
                    <select
                        id="subRole"
                        name="subRole"
                        value={formData.subRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>
                        <option value="IQAC">IQAC</option>
                        <option value="R&C">R&C</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="CD">CD</option>
                        <option value="SA">SA</option>
                        <option value="IR">IR</option>
                        <option value="AD">AD</option>
                        <option value="SOE">SOE</option>
                        <option value="COE">COE</option>
                        <option value="SOP">SOP</option>
                    </select>
                </div>
            );
        }

        if (formData.role === 'Asso.Dean') {
            return (
                <div className="subrolecss">
                    <label htmlFor="subRole">Department:</label>
                    <select
                        id="subRole"
                        name="subRole"
                        value={formData.subRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>
                        <option value="SOE">SOE</option>
                        <option value="IQAC">IQAC</option>
                        <option value="AD">AD</option>
                        <option value="FED">FED</option>
                    </select>
                </div>
            );
        }

        if (formData.role === 'HOD') {
            return (
                <div className="subrolecss">
                    <label htmlFor="subRole">Department:</label>
                    <select
                        id="subRole"
                        name="subRole"
                        value={formData.subRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="CSE">CSE</option>
                        <option value="AIML">AIML</option>
                        <option value="CE">CE</option>
                        <option value="MECH">MECH</option>
                        <option value="EEE">EEE</option>
                        <option value="ECE">ECE</option>
                        <option value="Ag.E">Ag.E</option>
                        <option value="MPE">MPE</option>
                        <option value="FED">FED</option>
                    </select>
                </div>
            );
        }

        if (formData.role === 'Faculty') {
            return (
                <div className="subrolecss">
                    <label htmlFor="department">Department:</label>
                    <select
                        id="department"
                        name="subRole"
                        value={formData.subRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="CSE">CSE</option>
                        <option value="AIML">AIML</option>
                        <option value="CE">CE</option>
                        <option value="MECH">MECH</option>
                        <option value="EEE">EEE</option>
                        <option value="ECE">ECE</option>
                        <option value="Ag.E">Ag.E</option>
                        <option value="MPE">MPE</option>
                        <option value="FED">FED</option>
                    </select>
                </div>
            );
        }

        return null;
    };

    return (
        <div className="login-page-shell">
            {/* Header */}
            <header className="login-header-bar">
                <div className="login-header-left">
                    <img
                        src={logo}
                        alt="Aditya University"
                        className="login-header-logo"
                    />

                    <div className="login-header-text">
                        <span className="login-header-title">AUS INTRANET</span>
                        <span className="login-header-subtitle">
                            Aditya University Intranet Portal
                        </span>
                    </div>
                </div>
                {/* NEW: right-side back button */}
                <div className="login-header-right">
                    <button
                        className="login-back-home-btn"
                        onClick={() => navigate("/")}
                    >
                        ← Back to Home
                    </button>
                </div>
            </header>

            {/* Main content */}
            <main className="login-main-shell">
                <div className={`login-container ${isRegistering ? "registering" : ""}`}>
                    <h2 className="login-header">{isRegistering ? "Register" : "Login"}</h2>


                    <form onSubmit={handleSubmit}>
                        <div className="login-form-group">
                            <label htmlFor="role">Select Role:</label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                required
                                className="login-role-select"
                            >
                                <option value="">Select your role</option>
                                <option value="Student">Student</option>
                                <option value="Faculty">Faculty</option>
                                <option value="HOD">HOD</option>
                                <option value="Dean">Dean</option>
                                <option value="Asso.Dean">Associate Dean</option>
                            </select>
                        </div>

                        {isRegistering && (
                            <>
                                <div className="login-form-group">
                                    <label htmlFor="username">Full Name:</label>
                                    <input
                                        type="text"
                                        id="username"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="login-form-group">
                                    <label htmlFor="institutionId">Employee ID</label>

                                    <input
                                        type="text"
                                        id="institutionId"
                                        name="institutionId"
                                        value={formData.institutionId}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {renderSubRoleOptions()}
                            </>
                        )}

                        <div className="login-form-group">
                            <label htmlFor="email">Email:</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="login-form-group">
                            <label htmlFor="password">Password:</label>
                            <div className="password-input-container">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <span
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle-icon"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                            {errorMessage && (
                                <div className="error-message">{errorMessage}</div>
                            )}
                        </div>

                        {isRegistering && (
                            <div className="login-form-group">
                                <label htmlFor="confirmPassword">Confirm Password:</label>
                                <div className="password-input-container">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <span
                                        onClick={() =>
                                            setShowConfirmPassword(!showConfirmPassword)
                                        }
                                        className="password-toggle-icon"
                                    >
                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                </div>
                            </div>
                        )}

                        <button type="submit" className="button1">
                            {isRegistering ? "Register" : "Login"}
                        </button>

                        <p
                            onClick={() => setIsRegistering(!isRegistering)}
                            className="register-toggle"
                        >
                            {isRegistering
                                ? "Already have an account? Login"
                                : "Don’t have an account? Register"}
                        </p>

                        {!isRegistering && (
                            <p
                                id="forgot-password"
                                onClick={() => navigate("/reset-password")}
                            >
                                Forgot Password?
                            </p>
                        )}
                    </form>
                </div>
            </main>

            {/* Footer (shared across components) */}
            <footer className="global-footer">
                © {new Date().getFullYear()} Aditya University. All rights reserved.
            </footer>
        </div>
    );

};

LoginForm.propTypes = {
    setIsLoggedIn: PropTypes.func.isRequired,
    setUserRole: PropTypes.func.isRequired,
    setUsersubRole: PropTypes.func.isRequired,
};

export default LoginForm;

