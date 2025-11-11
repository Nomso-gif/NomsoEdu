import Course from "../model/Course.js";

// @desc Get all courses
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get a course by ID
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create a new course
export const createCourse = async (req, res) => {
  try {
    const { title, description, level, duration, instructor, image, price } = req.body;

    const course = new Course({
      title,
      description,
      level,
      duration,
      instructor,
      image,
      price,
    });

    await course.save();
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update a course
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete a course
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ @desc Add lesson + quizzes to a course
export const addLessonToCourse = async (req, res) => {
  const courseId = req.params.id;
  const { title, content, videoUrl, quizzes } = req.body;

  if (!title) return res.status(400).json({ message: "Lesson title is required" });

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const newLesson = { title, content, videoUrl, quizzes: quizzes || [] };
    course.lessons.push(newLesson);

    await course.save();
    res.status(201).json({ message: "Lesson added successfully", lesson: newLesson });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
