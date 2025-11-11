import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

const CourseDashboard = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState({});
  const [activeLesson, setActiveLesson] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!token) return;

      try {
        const [courseRes, progressRes] = await Promise.all([
          fetch(`http://localhost:3000/api/courses/${id}`),
          fetch(`http://localhost:3000/api/enrollments/progress/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const courseData = await courseRes.json();
        const progressData = await progressRes.json();

        const lessonsProgress = {};
        progressData.lessons.forEach((l) => {
          lessonsProgress[l.lessonId] = {
            completed: l.completed,
            score: l.score,
            answers: l.answers || {},
          };
        });

        setCourse(courseData);
        setProgress(lessonsProgress);
        setActiveLesson(courseData.lessons[0] || null);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [id, token]);

  if (!course) return <p>Loading...</p>;

  const handleAnswer = (quizIdx, option) => {
    setAnswers((prev) => ({ ...prev, [quizIdx]: option }));
  };

  const submitQuiz = async () => {
    if (!activeLesson?.quizzes) return;

    const correctCount = activeLesson.quizzes.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.correctAnswer ? 1 : 0),
      0
    );

    const finalScore = correctCount;
    setScore(`${finalScore} / ${activeLesson.quizzes.length}`);

    try {
      const res = await fetch(
        `http://localhost:3000/api/enrollments/${user.enrollmentId}/progress`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            lessonId: activeLesson._id,
            answers,
            score: finalScore,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save progress");

      setProgress((prev) => ({
        ...prev,
        [activeLesson._id]: { completed: true, score: finalScore, answers },
      }));

      setMessage("Progress saved ✅");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const completedLessons = Object.values(progress).filter((p) => p.completed).length;
  const totalLessons = course.lessons.length;
  const averageScore =
    Object.values(progress).length > 0
      ? (
          Object.values(progress).reduce((acc, p) => acc + (p.score || 0), 0) /
          totalLessons
        ).toFixed(1)
      : 0;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>

      <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow">
        <p className="text-lg font-semibold">
          Progress: {completedLessons} / {totalLessons} lessons completed
        </p>
        <p className="text-lg font-semibold">Average Score: {averageScore} points</p>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Lessons</h2>
        <ul className="flex gap-2 overflow-x-auto">
          {course.lessons.map((lesson) => {
            const prog = progress[lesson._id] || {};
            return (
              <li key={lesson._id}>
                <button
                  className={`px-3 py-1 rounded flex items-center gap-2 ${
                    activeLesson?._id === lesson._id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200"
                  }`}
                  onClick={() => {
                    setActiveLesson(lesson);
                    setAnswers({});
                    setScore(prog?.score ? `${prog.score} / ${lesson.quizzes?.length || 0}` : null);
                    setMessage("");
                  }}
                >
                  {lesson.title} {prog.completed && <span>✅</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {activeLesson && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">{activeLesson.title}</h2>
          {activeLesson.videoUrl && (
            <iframe
              src={activeLesson.videoUrl}
              title={activeLesson.title}
              className="w-full h-64 mb-4"
            ></iframe>
          )}
          <p className="mb-4">{activeLesson.content}</p>

          {activeLesson.quizzes?.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Quiz</h3>
              {activeLesson.quizzes.map((quiz, idx) => (
                <div key={idx} className="mb-3">
                  <p className="font-semibold">{quiz.question}</p>
                  <div className="flex flex-col gap-1">
                    {quiz.options.map((option, i) => (
                      <label key={i} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`quiz-${idx}`}
                          value={option}
                          checked={answers[idx] === option}
                          onChange={() => handleAnswer(idx, option)}
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                onClick={submitQuiz}
                className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
              >
                Submit Quiz
              </button>
              {score && <p className="mt-2 font-semibold">Score: {score}</p>}
              {message && <p className="mt-2 text-blue-600">{message}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CourseDashboard;
