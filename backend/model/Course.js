import mongoose from "mongoose";

// Quiz schema
const quizSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }], // multiple choice
  correctAnswer: { type: String, required: true }, // must match one of the options
});

// Lesson schema
const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String }, 
  videoUrl: { type: String }, 
  quizzes: [quizSchema], 
});

// Course schema
const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    introduction: { type: String }, 
    description: { type: String, required: true }, 
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    duration: { type: String }, 
    instructor: { type: String },
    image: { type: String },
    price: {
      type: Number,
      default: 0,
      set: (v) => Number(v) || 0, 
    },
    lessons: [lessonSchema], 
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
