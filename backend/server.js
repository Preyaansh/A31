const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const careerGuideRoutes = require("./routes/careerGuideRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);
app.use("/guides", careerGuideRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});