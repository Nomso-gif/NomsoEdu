import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import about1 from "../assets/about1.jpg";
import stud from "../assets/stud.jpg";
import stud1 from "../assets/stud1.jpg";
import stud2 from "../assets/stud2.jpg";
import stud3 from "../assets/stud3.jpg";
import stud4 from "../assets/stud4.jpg";
import stud5 from "../assets/stud5.jpg";
import CourseCard from "./CourseCard";

const Courses = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const courseImages = [stud, stud1, stud2, stud3, stud4, stud5];

  // Fetch courses and enrollments
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/courses");
        if (!res.ok) throw new Error("Failed to fetch courses");
        const data = await res.json();
        setCourses(data);
      } catch (err) {
        console.error("Courses error:", err.message);
      }
    };

    const fetchEnrollments = async () => {
      if (!token) return;
      try {
        const res = await fetch("http://localhost:3000/api/enrollments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch enrollments");
        const data = await res.json();
        setEnrollments(data);
      } catch (err) {
        console.error("Enrollments error:", err.message);
        setEnrollments([]);
      }
    };

    fetchCourses();
    fetchEnrollments();
  }, [token]);

  const handleEnrollClick = async (course) => {
    if (!user || !token) {
      alert("Please log in to enroll in a course.");
      return;
    }

    const existingEnrollment = enrollments.find(
      (e) => e.courseId._id === course._id
    );
    if (existingEnrollment) {
      navigate(`/courses/${course._id}`);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:3000/api/enrollments/course/${course._id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Enrollment failed");

      // Update enrollments state
      setEnrollments((prev) => [...prev, data.enrollment]);

      // ✅ Immediately navigate to course detail
      navigate(`/courses/${course._id}`);
    } catch (err) {
      console.error("Enroll error:", err.message);
      alert("Error: " + err.message);
    }
  };

  const visibleCourses = showAll ? courses : courses.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[345px] sm:h-[540px] md:h-[280px] lg:h-[350px] bg-slate-900 py-12 px-6 md:px-12 overflow-hidden">
        <img
          src={about1}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-9xl mx-auto px-4 text-left">
          <h1 className="text-3xl lg:text-5xl font-bold mb-6 text-white font-Poetsen">
            Our Courses
          </h1>
          <p className="text-lg sm:text-lg md:text-xl lg:text-xl text-white mb-4 leading-relaxed">
            Discover a wide range of courses designed to equip you <br /> with
            practical skills and knowledge for success.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="features" className="bg-gray-300 py-12 w-full">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-left text-xl font-bold mb-10 text-black">
            Showing {visibleCourses.length} of {courses.length} Courses
          </h2>

          {courses.length === 0 ? (
            <p className="text-left text-gray-600">
              No courses available at the moment.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {visibleCourses.map((course, idx) => {
                const userEnrollment = enrollments.find(
                  (enroll) => enroll.courseId._id === course._id
                );
                return (
                  <CourseCard
                    key={course._id || idx}
                    course={course}
                    image={courseImages[idx % courseImages.length]}
                    userEnrollment={userEnrollment}
                    handleEnrollClick={() => handleEnrollClick(course)}
                  />
                );
              })}
            </div>
          )}

          {courses.length > 6 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-8 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          )}
        </div>
      </section>
    </>
  );
};

export default Courses;
