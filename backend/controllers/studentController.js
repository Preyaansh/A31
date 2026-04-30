const Student = require("../models/Student");
const Course = require("../models/Course");

// CREATE
exports.createStudent = async (req, res) => {
  try {
    const student = new Student({ name: req.body.name });
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ (IMPORTANT UPDATE)
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("courses")
      .populate("careerGuide");

    res.json(students);
  } catch (err) {
    res.status(500).json(err);
  }
};

// MANY-TO-MANY ASSIGN
exports.assignCourse = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    await Student.findByIdAndUpdate(studentId, {
      $addToSet: { courses: courseId }
    });

    await Course.findByIdAndUpdate(courseId, {
      $addToSet: { students: studentId }
    });

    res.json({ message: "Course assigned" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};