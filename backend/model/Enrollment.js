import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    answers: { type: Object, default: {} },
  },
  { _id: false }
);

const enrollmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    paid: { type: Boolean, default: false },
    paymentInfo: {
      reference: String,
      amount: Number,
      method: String,
      status: String,
    },
    progress: { type: Map, of: progressSchema, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model("Enrollment", enrollmentSchema);
