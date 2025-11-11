// backend/controllers/statsController.js
import Course from "../model/Course.js";
import Enrollment from "../model/Enrollment.js";

// GET /api/stats
export const getStats = async (req, res) => {
  try {
    // Total courses
    const coursesCount = await Course.countDocuments();

    // Total enrolled courses (all enrollments)
    const enrolledCourses = await Enrollment.countDocuments();

    // Active learners (unique users who have started at least 1 lesson)
    const allEnrollments = await Enrollment.find({}).lean();

    const activeLearnersSet = new Set();

    allEnrollments.forEach((enroll) => {
      if (enroll.progress && Object.keys(enroll.progress).length > 0) {
        activeLearnersSet.add(enroll.userId.toString());
      }
    });

    const activeLearners = activeLearnersSet.size;

    res.json({
      courses: coursesCount,
      enrolledCourses,
      activeLearners,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
