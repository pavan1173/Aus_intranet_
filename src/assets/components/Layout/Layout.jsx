import PropTypes from 'prop-types';
import "./Layout.css";

const Layout = ({ children }) => (
  <div className="app-layout">
    {children}
    <footer className="app-footer">
      © {new Date().getFullYear()} Aditya University Intranet
    </footer>
  </div>
);

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
