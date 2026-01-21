import { useNavigate } from "react-router-dom";
import "./Homepage.css";
import logo from "../images/11.png";
import loginIcon from "../images/login.svg";
import Layout from "../Layout/Layout";
const Homepage = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/LoginForm");
  };

  return (
    <Layout>
    <div className="landing-container">
      <header className="landing-header">
        <img src={logo} alt="Aditya University Logo" className="top-left-image" />
        <button className="button3" onClick={handleLoginClick}>
        <img src={loginIcon} alt="" className="login-button-icon" />
        Login
      </button>

      </header>

      <section className="landing-content">
        <h1 className="landing-title">
          Welcome to Aditya University Intranet
        </h1>
        <p className="landing-subtitle">
          One secure place for announcements, resources, and faculty information.
        </p>
      </section>

    </div>
    </Layout>
  );
};

export default Homepage;
