import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  instructor: String,
  capacity: { type: Number, default: 30 },
  enrolledStudents: { type: Number, default: 0 },
});

export default mongoose.model("Course", courseSchema);
