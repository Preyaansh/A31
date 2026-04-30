const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,

  // MANY-TO-MANY
  courses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course"
    }
  ],

  // ONE-TO-MANY (Career Guide)
  careerGuide: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CareerGuide"
  }
});

module.exports = mongoose.model("Student", studentSchema);