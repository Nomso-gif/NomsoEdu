import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const CourseCard = ({ course, image, userEnrollment, handleEnrollClick }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const isEnrolled =
    userEnrollment?.paid || userEnrollment?.paymentInfo?.status === "completed";

  const allLessonsCompleted =
    isEnrolled &&
    course.lessons &&
    course.lessons.length > 0 &&
    course.lessons.every(
      (lesson) => userEnrollment?.progress?.[lesson._id]?.completed
    );

  return (
    <div
      onClick={() => {
        if (isEnrolled) {
          navigate(`/courses/${course._id}`);
        }
      }}
      className="cursor-pointer p-6 rounded-lg bg-white shadow-md flex flex-col items-center text-center border-2 border-transparent hover:border-blue-500 hover:rounded-tr-3xl transition-all duration-300"
    >
      <img
        src={image || ""}
        alt={course.title || "Course Image"}
        className="w-[95vw] sm:w-full h-auto object-cover rounded-2xl shadow-lg"
      />

      <h3 className="text-xl font-semibold mt-7">
        {course.title || "Untitled"}
      </h3>
      <p
        className={`mt-2 font-bold px-3 py-1 rounded-full text-sm ${
          course.price === 0
            ? "bg-green-500 text-white"
            : "bg-yellow-500 text-white"
        }`}
      >
        {course.price === 0 ? "Free" : `₦${course.price.toLocaleString()}`}
      </p>
      {/* Show progress only if enrolled */}
      {isEnrolled && (
        <p
          className={`mt-2 font-semibold ${
            allLessonsCompleted ? "text-green-600" : "text-orange-500"
          }`}
        >
          {allLessonsCompleted ? "Completed" : "In Progress"}
        </p>
      )}
      {/* Show enroll button only if not enrolled */}
      {!isEnrolled && (
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent triggering navigation
            handleEnrollClick(course._id);
          }}
          className="mt-3 px-6 py-2 rounded-xl font-semibold text-white bg-cyan-600 hover:bg-cyan-700"
        >
          {course.price === 0 ? "Enroll for Free" : "Pay to Enroll"}
        </button>
      )}
    </div>
  );
};

export default CourseCard;
