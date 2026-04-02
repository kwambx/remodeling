import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import EmployeeRegister from "./components/EmployeeRegister";
import EmployeeLogin from "./components/EmployeeLogin";
import EmployeeForm from "./components/Employee";
import Team from "./components/Team";
import HomePage from "./pages/Home";
import Layout from "./components/Layout";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import UserLogin from "./components/UserLogin";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import UserRegister from "./components/UserRegister";

function App() {
  const [user, setUser] = useState(null);
  const [currentEmployee, setCurrentEmployee] = useState(null); // ✅ add this

  const handleLogin = (user) => {
    setCurrentEmployee(user); // ✅ now defined
    console.log("Logged in:", user);
  };

  const [showRegister, setShowRegister] = useState(true);

  const handleRegister = (newUser) => {
    setEmployees((prev) => [...prev, newUser]);
  };
  const [currentUser, setCurrentUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [employees, setEmployees] = useState([]);

  const addEmployee = (emp) => setEmployees([...employees, emp]);

  return (
    <div className="min-h-screen bg-white">
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage employees={employees} />
              </Layout>
            }
          />
          <Route
            path="/employeeregister"
            element={
              showRegister && (
                <EmployeeRegister
                  onRegister={handleRegister}
                  onClose={() => setShowRegister(false)}
                />
              )
            }
          />
          <Route
            path="/employeelogin"
            element={
              <EmployeeLogin onLogin={(user) => setCurrentEmployee(user)} />
            }
          />

          <Route
            path="/userregister"
            element={
              <Layout>
                <UserRegister onRegister={(u) => setCurrentUser(u)} />
              </Layout>
            }
          />
          <Route
            path="/login"
            element={
              <Layout>
                <UserLogin onLogin={(u) => setCurrentUser(u)} />
              </Layout>
            }
          />

          <Route
            path="/form"
            element={
              <Layout>
                <EmployeeForm onAdd={addEmployee} />
              </Layout>
            }
          />

          <Route
            path="/team"
            element={
              <Layout>
                <Team employees={employees} />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <AboutUs />
              </Layout>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard user={user} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/service"
            element={
              <Layout>
                <Services />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <ContactUs />
              </Layout>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
