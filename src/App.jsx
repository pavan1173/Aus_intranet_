import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from "./assets/components/LoginForm/LoginForm";
import ResetPassword from "./assets/components/ResetPassword/ResetPassword";
import Add from "./assets/components/Add/Add";
import Announcements from "./assets/components/Announcements/Announcements";
import MyData from "./assets/components/MyData/MyData";
import 'bootstrap/dist/css/bootstrap.min.css';

import FacultyPage from "./assets/components/FacultyPage/Faculty";
import Homepage from "./assets/components/Home-page/Homepage";
import StudentDashboard from "./assets/components/StudentDashboard/StudentDashboard";
import HODDashboard from "./assets/components/HODDashboard/HODDashboard";








const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem('isLoggedIn') === 'true'
  );
  const [userRole, setUserRole] = useState(sessionStorage.getItem('userRole') || '');
  // const [usersubRole, setUsersubRole] = useState(sessionStorage.getItem('usersubRole') || '');
  const [usersubRole, setUsersubRole] = useState(sessionStorage.getItem('usersubRole') || '');

  useEffect(() => {
    sessionStorage.setItem('isLoggedIn', isLoggedIn);
    console.log(usersubRole); // Silence lint warning
  }, [isLoggedIn, usersubRole]);

  useEffect(() => {
    if (isLoggedIn) {
      window.history.pushState(null, "", window.location.href);
      window.onpopstate = () => {
        window.history.go(1);
      };
    }
  }, [isLoggedIn]);

  return (
    <Routes>

      <Route
        path='/'
        element={<Homepage />}
      />

      <Route
        path='/LoginForm'
        element={<LoginForm setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} setUsersubRole={setUsersubRole} />}
      />

      {isLoggedIn && userRole === 'Faculty' && (
        <Route
          path='/faculty-dashboard'
          element={<FacultyPage />}
        />
      )}

      {isLoggedIn && userRole === 'HOD' && (
        <Route
          path='/hod-dashboard'
          element={<HODDashboard />}
        />
      )}

      {isLoggedIn && userRole === 'Student' && (
        <Route
          path='/student-dashboard'
          element={<StudentDashboard />}
        />
      )}

      {isLoggedIn && (
        <Route
          path='/add-file'
          element={<Add />}
        />
      )}

      {isLoggedIn && (
        <Route
          path='/announcements'
          element={<Announcements />}
        />
      )}

      {isLoggedIn && (
        <Route
          path='/my-data'
          element={<MyData />}
        />
      )}

      <Route
        path='/reset-password'
        element={<ResetPassword />}
      />

      <Route
        path="*"
        element={
          <Navigate
            to={
              isLoggedIn
                ? userRole === "Faculty"
                  ? `/faculty-dashboard`
                  : userRole === "Student"
                    ? `/student-dashboard`
                    : "/"
                : "/"
            }
            replace
          />
        }
      />

    </Routes>
  );
};

export default App;
