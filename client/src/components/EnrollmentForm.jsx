import { useState, useEffect } from "react";
import Button from "./Button";

const EnrollmentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    course: "",
  });

  const [courses, setCourses] = useState([]); // creates a state variable "courses"
  const [loading, setLoading] = useState(false); // keeps track of whether something is currently loading
  // False- (nothing is loading when the component first renders)

  // Fetch courses from DB
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/courses");
        const data = await res.json();
        if (res.ok) {
          setCourses(data);
        } else {
          console.error("Failed to fetch courses:", data.message);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ " + data.message);
        setFormData({
          fullName: "",
          email: "",
          phoneNumber: "",
          course: "",
        });
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      alert("⚠️ Error submitting form: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-black w-full px-4 py-8 rounded-xl shadow-md mx-auto overflow-visible"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Enrollment Form</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative overflow-visible">
        {/* Full Name */}
        <div className="text-left">
          <label htmlFor="fullName" className="block font-medium mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            required
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Email */}
        <div className="text-left">
          <label htmlFor="email" className="block font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            required
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Phone Number */}
        <div className="md:col-span-2 text-left">
          <label htmlFor="phoneNumber" className="block font-medium mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            required
            onChange={handleChange}
            placeholder="+234 567 8768 6754"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Course Selection */}
        <div className="md:col-span-2 text-left relative z-20">
          <label htmlFor="course" className="block font-medium mb-1">
            Select Course
          </label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className="relative z-20 w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-white"
          >
            <option value="">-- Choose a Course --</option>
            {courses.length > 0 ? (
              courses.map((course) => (
                <option key={course._id} value={course.title}>
                  {course.title}
                </option>
              ))
            ) : (
              <option disabled>Loading courses...</option>
            )}
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6 text-center">
        <Button
          type="submit"
          text={loading ? "Submitting..." : "Enroll Now"}
          disabled={loading}
          className={`${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-cyan-600 hover:bg-cyan-700"
          } text-white px-6 py-3 rounded-xl font-semibold w-full sm:w-auto`}
        />
      </div>
    </form>
  );
};

export default EnrollmentForm;
