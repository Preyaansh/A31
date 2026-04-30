const mongoose = require("mongoose");

const careerGuideSchema = new mongoose.Schema({
  name: String,
  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student"
    }
  ]
});

module.exports = mongoose.model("CareerGuide", careerGuideSchema);