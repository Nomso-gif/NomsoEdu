import { useContext } from "react";
import { ThemeContext } from "./components/ThemeProvider";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Courses from "./components/Courses";
import CourseDetail from "./components/CourseDetail"; // ✅ import the new component
import CourseDashboard from "./components/CourseDashboard";
import Contact from "./components/Contact";
import Enrollment from "./components/Enrollment";
import Navbar from "./components/Navbar";
import LoginSimulator from "./components/LoginSimulator";
import Register from "./components/Register";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import PayPage from "./components/PayPage";

const App = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      } transition-all duration-1000`}
    >
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses/:courseId"
          element={
            <ProtectedRoute>
              <CourseDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/course/:id"
          element={
            <ProtectedRoute>
              <CourseDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/pay/:courseId" element={<PayPage />} />
        <Route
          path="/enrollment"
          element={
            <ProtectedRoute>
              <Enrollment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginSimulator />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;
