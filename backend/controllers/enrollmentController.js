import Enrollment from "../models/enrollmentModel.js";
import Course from "../models/courseModel.js";

// Enroll in a course
export const enrollInCourse = async (req, res) => {
  const { courseId } = req.body;

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    if (course.enrolledStudents >= course.capacity)
      return res.status(400).json({ message: "Course is full" });

    const existing = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });
    if (existing)
      return res.status(400).json({ message: "Already enrolled in this course" });

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId,
    });

    course.enrolledStudents += 1;
    await course.save();

    res.status(201).json({ message: "Enrolled successfully", enrollment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student’s enrolled courses
export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id }).populate(
      "course"
    );
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
