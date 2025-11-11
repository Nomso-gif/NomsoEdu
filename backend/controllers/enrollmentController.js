import Enrollment from "../model/Enrollment.js";
import Course from "../model/Course.js";

// ✅ Enroll user in a course
export const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    // 1. Make sure course exists
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // 2. Check if already enrolled
    const existing = await Enrollment.findOne({
      userId: req.user._id,
      courseId,
    });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Already enrolled in this course" });
    }

    // 3. Build lesson progress
    const progress = {};
    course.lessons.forEach((lesson) => {
      progress[lesson._id] = { completed: false, score: 0, answers: {} };
    });

    // 4. Create enrollment
    const enrollment = new Enrollment({
      userId: req.user._id,
      courseId,
      paid: course.price === 0,
      paymentInfo: {
        reference: course.price > 0 ? "txn-" + Date.now() : "free",
        amount: course.price,
        method: course.price > 0 ? "card" : "free",
        status: course.price > 0 ? "pending" : "completed",
      },
      progress,
      completed: false,
    });

    await enrollment.save();
    res.status(201).json({ message: "Successfully enrolled!", enrollment });
  } catch (err) {
    console.error("Enrollment error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all enrollments for the logged-in user
export const getUserEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user._id })
      .populate("courseId", "title description lessons")
      .lean();

    res.json(enrollments);
  } catch (err) {
    console.error("Fetch enrollments error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Mark a lesson as complete
export const markLessonComplete = async (req, res) => {
  try {
    const { courseId, lessonId } = req.params;

    const enrollment = await Enrollment.findOne({
      userId: req.user._id,
      courseId,
    });
    if (!enrollment) {
      return res.status(400).json({ message: "You must enroll first." });
    }

    if (!enrollment.progress[lessonId]) {
      return res.status(404).json({ message: "Lesson not found in progress." });
    }

    enrollment.progress[lessonId].completed = true;
    await enrollment.save();

    res.json({ message: "Lesson marked as complete", enrollment });
  } catch (err) {
    console.error("Mark lesson complete error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
