import React, { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  deleteStudent,
  getCourses,
  assignCourse,
  getGuides,
  createGuide,
  assignGuide
} from "../services/api";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [guides, setGuides] = useState([]);

  const [name, setName] = useState("");
  const [guideName, setGuideName] = useState("");

  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [guideId, setGuideId] = useState("");

  const load = async () => {
    const s = await getStudents();
    const c = await getCourses();
    const g = await getGuides();

    setStudents(s.data);
    setCourses(c.data);
    setGuides(g.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addStudent = async () => {
    if (!name) return;
    await createStudent({ name });
    setName("");
    load();
  };

  const addGuide = async () => {
    if (!guideName) return;
    await createGuide({ name: guideName });
    setGuideName("");
    load();
  };

  const remove = async (id) => {
    await deleteStudent(id);
    load();
  };

  const assignCourseHandler = async () => {
    if (!studentId || !courseId) return;
    await assignCourse({ studentId, courseId });
    load();
  };

  const assignGuideHandler = async () => {
    if (!studentId || !guideId) return;
    await assignGuide({ studentId, guideId });
    load();
  };

  return (
    <div className="card p-4 shadow-lg">

      {/* HEADER */}
      <h2 className="text-primary mb-3">Students</h2>

      {/* ADD STUDENT */}
      <div className="input-group mb-4">
        <input
          className="form-control"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-success px-4" onClick={addStudent}>
          Add
        </button>
      </div>

      {/* STUDENT LIST */}
      {students.length === 0 ? (
        <p className="text-danger text-center">No students found</p>
      ) : (
        <div className="mb-4">
          {students.map((s) => (
            <div className="card mb-3 p-3 shadow-sm" key={s._id}>
              <div className="d-flex justify-content-between">
                <h5>{s.name}</h5>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => remove(s._id)}
                >
                  Delete
                </button>
              </div>

              {/* COURSES */}
              <div className="mt-2">
                <strong>Courses:</strong>
                {s.courses.length > 0 ? (
                  <ul className="mb-1">
                    {s.courses.map((c) => (
                      <li key={c._id}>{c.title}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-1">No courses assigned</p>
                )}
              </div>

              {/* GUIDE */}
              {s.careerGuide ? (
                <p className="text-warning mb-0">
                  Guide: {s.careerGuide.name}
                </p>
              ) : (
                <p className="text-muted mb-0">No guide assigned</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ASSIGN COURSE */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="text-primary">Assign Course (Many-to-Many)</h5>

        <div className="d-flex gap-2 mt-2">
          <select
            className="form-select"
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option>Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            onChange={(e) => setCourseId(e.target.value)}
          >
            <option>Select Course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={assignCourseHandler}>
            Assign
          </button>
        </div>
      </div>

      {/* FILTER + MAP */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="text-success">Students with Courses</h5>
        <ul>
          {students
            .filter((s) => s.courses.length > 0)
            .map((s) => (
              <li key={s._id}>
                {s.name} has {s.courses.length} courses
              </li>
            ))}
        </ul>

        <h5 className="text-info mt-3">Students with Career Guide</h5>
        <ul>
          {students
            .filter((s) => s.careerGuide)
            .map((s) => (
              <li key={s._id}>
                {s.name} → {s.careerGuide.name}
              </li>
            ))}
        </ul>
      </div>

      {/* CAREER GUIDES */}
      <div className="card p-3 shadow-sm">
        <h4 className="text-warning">Career Guides</h4>

        <div className="input-group mb-3">
          <input
            className="form-control"
            placeholder="Enter guide name"
            value={guideName}
            onChange={(e) => setGuideName(e.target.value)}
          />
          <button className="btn btn-warning" onClick={addGuide}>
            Add
          </button>
        </div>

        {guides.length > 0 && (
          <div>
            {guides.map((g) => (
              <div className="card mb-2 p-2" key={g._id}>
                <strong>{g.name}</strong>

                {g.students.length > 0 ? (
                  <ul className="mb-1">
                    {g.students.map((s) => (
                      <li key={s._id}>{s.name}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted mb-1">
                    No students assigned
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <h6 className="mt-3">Assign Career Guide</h6>

        <div className="d-flex gap-2">
          <select
            className="form-select"
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option>Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            onChange={(e) => setGuideId(e.target.value)}
          >
            <option>Select Guide</option>
            {guides.map((g) => (
              <option key={g._id} value={g._id}>
                {g.name}
              </option>
            ))}
          </select>

          <button className="btn btn-warning" onClick={assignGuideHandler}>
            Assign
          </button>
        </div>
      </div>
    </div>
  );
}