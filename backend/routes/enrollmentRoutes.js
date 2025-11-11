// routes/enrollmentRoutes.js
import express from "express";
import Enrollment from "../model/Enrollment.js";
import Course from "../model/Course.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Helper
const initLessonProgress = () => ({
  completed: false,
  score: 0,
  answers: {},
});

// ✅ Route: Get total enrollments and unique learners
router.get("/stats", async (req, res) => {
  try {
    const totalEnrollments = await Enrollment.countDocuments(); // counts all enrollments
    const uniqueLearners = await Enrollment.distinct("userId"); // unique students

    res.json({
      totalEnrollments,
      uniqueLearners: uniqueLearners.length,
    });
  } catch (err) {
    console.error("🔥 Error fetching enrollment stats:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Enroll in a course
router.post("/course/:courseId", auth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    console.log("📌 Enroll request:", { courseId, userId });

    const course = await Course.findById(courseId).lean();
    if (!course) {
      console.log("❌ Course not found:", courseId);
      return res.status(404).json({ message: "Course not found" });
    }

    let enrollment = await Enrollment.findOne({ userId, courseId }).lean();
    if (enrollment) {
      console.log("⚠️ Already enrolled:", enrollment._id);
      return res.status(200).json({ message: "Already enrolled", enrollment });
    }

    const progress = {};
    (course.lessons || []).forEach((lesson) => {
      progress[lesson._id.toString()] = initLessonProgress();
    });

    const price = Number(course.price) || 0;

    const created = await Enrollment.create({
      userId,
      courseId,
      paid: price === 0,
      paymentInfo: {
        reference: price === 0 ? "free" : "pending",
        amount: price,
        method: price === 0 ? "free" : "card",
        status: price === 0 ? "completed" : "pending",
      },
      progress,
      completed: false,
    });

    console.log("✅ Enrolled:", created._id);
    res
      .status(201)
      .json({ message: "Enrolled successfully", enrollment: created });
  } catch (err) {
    console.error("🔥 Enrollment error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get all user enrollments
router.get("/", auth, async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("📌 Fetch enrollments for user:", userId);

    const enrollments = await Enrollment.find({ userId })
      .populate("courseId", "title description lessons")
      .lean();

    console.log(`✅ Found ${enrollments.length} enrollments`);
    res.json(enrollments);
  } catch (err) {
    console.error("🔥 Fetch enrollments error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Mark lesson complete
router.patch(
  "/course/:courseId/lesson/:lessonId/complete",
  auth,
  async (req, res) => {
    try {
      const { courseId, lessonId } = req.params;
      const userId = req.user.id;

      console.log("📌 Mark complete request:", { courseId, lessonId, userId });

      const enrollment = await Enrollment.findOne({ userId, courseId });
      if (!enrollment) {
        console.log("❌ Enrollment not found for user:", userId);
        return res.status(400).json({ message: "You must enroll first." });
      }

      if (!enrollment.progress) enrollment.progress = {};
      if (!enrollment.progress[lessonId]) {
        enrollment.progress[lessonId] = initLessonProgress();
      }

      enrollment.progress[lessonId].completed = true;

      const allCompleted = Object.values(enrollment.progress).every(
        (p) => p.completed
      );
      enrollment.completed = allCompleted;

      await Enrollment.updateOne(
        { _id: enrollment._id },
        {
          $set: {
            progress: enrollment.progress,
            completed: enrollment.completed,
            updatedAt: new Date(),
          },
        }
      );

      const updated = await Enrollment.findById(enrollment._id).lean();
      console.log(
        `✅ Lesson ${lessonId} marked complete for user ${userId}`
      );
      res.json({
        message: "Lesson marked as complete ✅",
        enrollment: updated,
      });
    } catch (err) {
      console.error("🔥 Mark lesson complete error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// ✅ Submit quiz
router.post(
  "/course/:courseId/lesson/:lessonId/quiz",
  auth,
  async (req, res) => {
    try {
      const { courseId, lessonId } = req.params;
      const { answers } = req.body;
      const userId = req.user.id;

      console.log("📌 Quiz submit request:", {
        courseId,
        lessonId,
        userId,
        answers,
      });

      if (!answers || typeof answers !== "object") {
        console.log("❌ No answers submitted");
        return res.status(400).json({ message: "No answers submitted." });
      }

      const enrollment = await Enrollment.findOne({ userId, courseId }).lean();
      if (!enrollment) {
        console.log("❌ Enrollment not found for quiz submit");
        return res.status(400).json({ message: "You must enroll first." });
      }

      const course = await Course.findById(courseId).lean();
      if (!course) {
        console.log("❌ Course not found:", courseId);
        return res.status(404).json({ message: "Course not found" });
      }

      const lesson = course.lessons.find(
        (l) => l._id.toString() === lessonId
      );
      if (!lesson) {
        console.log("❌ Lesson not found:", lessonId);
        return res.status(404).json({ message: "Lesson not found" });
      }

      if (!enrollment.progress) enrollment.progress = {};
      if (!enrollment.progress[lessonId])
        enrollment.progress[lessonId] = initLessonProgress();

      const prevAnswers = enrollment.progress[lessonId].answers || {};
      const newAnswers = { ...prevAnswers };

      let score = 0;
      lesson.quizzes.forEach((quiz) => {
        const quizId = quiz._id.toString();
        const userAnswer = answers[quizId];
        if (typeof userAnswer !== "undefined") {
          if (userAnswer === quiz.correctAnswer) score++;
          newAnswers[quizId] = userAnswer;
        }
      });

      const setObj = {
        [`progress.${lessonId}.score`]: score,
        [`progress.${lessonId}.answers`]: newAnswers,
        [`progress.${lessonId}.completed`]: true,
      };

      const simulatedProgress = {
        ...enrollment.progress,
        [lessonId]: {
          ...(enrollment.progress[lessonId] || {}),
          score,
          answers: newAnswers,
          completed: true,
        },
      };
      const allCompleted = Object.values(simulatedProgress).every(
        (p) => p && p.completed
      );
      setObj["completed"] = allCompleted;

      console.log("🔧 Updating enrollment with:", JSON.stringify(setObj));

      await Enrollment.updateOne(
        { _id: enrollment._id },
        { $set: setObj, $currentDate: { updatedAt: true } }
      );

      const updated = await Enrollment.findById(enrollment._id).lean();
      console.log(
        `✅ Quiz submitted for lesson ${lessonId}, score: ${score}`
      );

      return res.json({
        message: "Quiz submitted ✅",
        score,
        total: lesson.quizzes.length,
        enrollment: updated,
      });
    } catch (err) {
      console.error("🔥 Quiz submission error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
