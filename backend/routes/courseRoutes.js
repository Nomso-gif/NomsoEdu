import express from "express";
import {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addLessonToCourse, // ✅ import
} from "../controllers/courseController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Course Routes
router.get("/", getCourses);         
router.get("/:id", getCourseById);   
router.post("/", createCourse);      
router.put("/:id", updateCourse);    
router.delete("/:id", deleteCourse); 

// ✅ Add lesson to a course (protected)
router.post("/:id/lessons", auth, addLessonToCourse); 

export default router;
