import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "./AuthContext";

const CourseDetail = ({ handleEnrollClick }) => {
  const { courseId } = useParams();
  const { token } = useAuth();

  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch course + enrollment
  const fetchData = async () => {
    try {
      // Fetch course
      const courseRes = await fetch(
        `http://localhost:3000/api/courses/${courseId}`
      );
      if (!courseRes.ok) throw new Error("Failed to fetch course");
      const courseData = await courseRes.json();
      setCourse(courseData);

      // Fetch enrollment
      const enrollRes = await fetch(`http://localhost:3000/api/enrollments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!enrollRes.ok) throw new Error("Failed to fetch enrollments");
      const enrollData = await enrollRes.json();
      const userEnroll = enrollData.find((e) => e.courseId._id === courseId);
      setEnrollment(userEnroll || null);

      setLoading(false);
    } catch (err) {
      console.error("CourseDetail fetch error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [courseId, token]);

  if (loading) return <p>Loading...</p>;
  if (!course) return <p>Course not found.</p>;

  if (course.price > 0 && (!enrollment || !enrollment.paid)) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
        <p className="mb-6">{course.description}</p>
        <p className="text-red-600 font-semibold mb-4">
          You must pay to access this course.
        </p>
        <button
          onClick={() => handleEnrollClick(course._id)}
          className="px-6 py-2 rounded-xl font-semibold text-white bg-cyan-600 hover:bg-cyan-700"
        >
          Pay to Enroll
        </button>
      </div>
    );
  }

  // ✅ Compute course completion on frontend
  const allLessonsCompleted =
    course.lessons.length > 0 &&
    course.lessons.every(
      (lesson) => enrollment?.progress?.[lesson._id]?.completed
    );

  // ✅ Mark lesson complete
  const handleMarkComplete = async (lessonId) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/enrollments/course/${course._id}/lesson/${lessonId}/complete`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to mark complete");

      alert("Lesson marked complete ✅");
      await fetchData();
    } catch (err) {
      console.error("Mark complete error:", err);
      alert(err.message);
    }
  };

  // ✅ Submit quiz
  const handleQuizSubmit = async (lessonId) => {
    try {
      setSubmitting(true);
      const res = await fetch(
        `http://localhost:3000/api/enrollments/course/${course._id}/lesson/${lessonId}/quiz`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ answers: quizAnswers }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Quiz submission failed");

      alert("Quiz submitted ✅");
      setQuizAnswers({});
      await fetchData(); // 🔄 refresh enrollment state
    } catch (err) {
      console.error("Quiz submit error:", err);
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="mb-6">{course.description}</p>

      <h2 className="text-xl font-semibold mb-4">
        Course Progress:{" "}
        {allLessonsCompleted ? "Course Completed" : "In Progress ❌"}
      </h2>

      {course.lessons.map((lesson) => {
        const lessonProgress = enrollment?.progress?.[lesson._id] || {};

        return (
          <div
            key={lesson._id}
            className="mb-8 p-4 border rounded-lg shadow-md"
          >
            <h3 className="text-lg font-bold mb-2">
              {lesson.title} {lessonProgress.completed ? "✅" : "❌"}
            </h3>

            {lesson.content && <p className="mb-2">{lesson.content}</p>}
            {lesson.videoUrl && (
              <iframe
                src={lesson.videoUrl}
                title={lesson.title}
                className="w-full h-64 mb-2"
              />
            )}

            {!lessonProgress.completed && (
              <button
                onClick={() => handleMarkComplete(lesson._id)}
                className="px-4 py-2 bg-green-500 text-white rounded mb-2"
              >
                Mark Lesson Complete
              </button>
            )}

            {/* Quiz */}
            {lesson.quizzes.length > 0 && (
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Quiz:</h4>
                {lesson.quizzes.map((q) => (
                  <div key={q._id} className="mb-2">
                    <p>{q.question}</p>
                    {q.options.map((opt) => (
                      <label key={opt} className="block">
                        <input
                          type="radio"
                          name={q._id}
                          value={opt}
                          checked={quizAnswers[q._id] === opt}
                          onChange={(e) =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [q._id]: e.target.value,
                            }))
                          }
                        />{" "}
                        {opt}
                      </label>
                    ))}
                  </div>
                ))}

                <button
                  onClick={() => handleQuizSubmit(lesson._id)}
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
                  disabled={submitting || lessonProgress.completed}
                >
                  {lessonProgress.completed
                    ? "Quiz Submitted ✅"
                    : "Submit Quiz"}
                </button>

                {/* Show quiz score */}
                {lessonProgress.score !== undefined && (
                  <p className="mt-2 font-semibold">
                    Quiz Score: {lessonProgress.score} / {lesson.quizzes.length}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CourseDetail;
