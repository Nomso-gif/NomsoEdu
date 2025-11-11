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

    // Make sure progress keys are strings (lesson._id.toString())
    const progress = {};
    (course.lessons || []).forEach((lesson) => {
      progress[lesson._id.toString()] = initLessonProgress();
    });

    // course.price should be Number by your schema but guard just in case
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
    res.status(201).json({ message: "Enrolled successfully", enrollment: created });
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

// ✅ Mark lesson complete (manual)
router.patch("/course/:courseId/lesson/:lessonId/complete", auth, async (req, res) => {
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

    // Recompute course completion
    const allCompleted = Object.values(enrollment.progress).every((p) => p.completed);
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
    console.log(`✅ Lesson ${lessonId} marked complete for user ${userId}`);
    res.json({ message: "Lesson marked as complete ✅", enrollment: updated });
  } catch (err) {
    console.error("🔥 Mark lesson complete error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Submit quiz (calculates score, updates nested fields safely)
router.post("/course/:courseId/lesson/:lessonId/quiz", auth, async (req, res) => {
  try {
    const { courseId, lessonId } = req.params;
    const { answers } = req.body;
    const userId = req.user.id;

    console.log("📌 Quiz submit request:", { courseId, lessonId, userId, answers });

    if (!answers || typeof answers !== "object") {
      console.log("❌ No answers submitted");
      return res.status(400).json({ message: "No answers submitted." });
    }

    // read enrollment as plain object (lean) so we don't accidentally rely on mongoose doc internals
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

    const lesson = course.lessons.find((l) => l._id.toString() === lessonId);
    if (!lesson) {
      console.log("❌ Lesson not found:", lessonId);
      return res.status(404).json({ message: "Lesson not found" });
    }

    if (!enrollment.progress) enrollment.progress = {};
    if (!enrollment.progress[lessonId]) enrollment.progress[lessonId] = initLessonProgress();

    // Start from previous answers if any
    const prevAnswers = enrollment.progress[lessonId].answers || {};
    const newAnswers = { ...prevAnswers };

    // calculate score
    let score = 0;
    lesson.quizzes.forEach((quiz) => {
      const quizId = quiz._id.toString();
      const userAnswer = answers[quizId];
      // treat explicit empty string / null as "answered"? only count if key exists
      if (typeof userAnswer !== "undefined") {
        if (userAnswer === quiz.correctAnswer) score++;
        newAnswers[quizId] = userAnswer;
      }
    });

    // Build the update payload using dot-notation (safer than replacing whole progress)
    const setObj = {
      [`progress.${lessonId}.score`]: score,
      [`progress.${lessonId}.answers`]: newAnswers,
      [`progress.${lessonId}.completed`]: true, // mark completed once submitted (per your requirement)
    };

    // compute what course completion would be after this update
    const simulatedProgress = { ...enrollment.progress, [lessonId]: { ...(enrollment.progress[lessonId] || {}), score, answers: newAnswers, completed: true } };
    const allCompleted = Object.values(simulatedProgress).every((p) => p && p.completed);
    setObj["completed"] = allCompleted;

    console.log("🔧 Updating enrollment with:", JSON.stringify(setObj));

    // single atomic update for those fields
    const updateResult = await Enrollment.updateOne(
      { _id: enrollment._id },
      { $set: setObj, $currentDate: { updatedAt: true } }
    );

    console.log("🔁 updateResult:", updateResult);

    // fetch updated enrollment to return
    const updated = await Enrollment.findById(enrollment._id).lean();
    console.log(`✅ Quiz submitted for lesson ${lessonId}, score: ${score}`);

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
});

export default router;
