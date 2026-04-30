const CareerGuide = require("../models/CareerGuide");
const Student = require("../models/Student");

// CREATE
exports.createGuide = async (req, res) => {
  const guide = new CareerGuide({ name: req.body.name });
  await guide.save();
  res.json(guide);
};

// READ
exports.getGuides = async (req, res) => {
  const guides = await CareerGuide.find().populate("students");
  res.json(guides);
};

// ASSIGN (ONE-TO-MANY)
exports.assignGuide = async (req, res) => {
  const { guideId, studentId } = req.body;

  await Student.findByIdAndUpdate(studentId, {
    careerGuide: guideId
  });

  await CareerGuide.findByIdAndUpdate(guideId, {
    $addToSet: { students: studentId }
  });

  res.json({ message: "Career Guide Assigned" });
};