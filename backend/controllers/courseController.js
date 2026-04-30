const Course = require("../models/Course");

// CREATE COURSE
exports.createCourse = async (req, res) => {
  try {
    const course = new Course({ title: req.body.title });
    await course.save();
    res.json(course);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET COURSES (IMPORTANT: populate students)
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("students");
    res.json(courses);
  } catch (err) {
    res.status(500).json(err);
  }
};