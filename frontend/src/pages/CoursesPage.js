import React, { useEffect, useState } from "react";
import { getCourses, createCourse } from "../services/api";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");

  const load = async () => {
    const res = await getCourses();
    setCourses(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addCourse = async () => {
    if (!title) return;
    await createCourse({ title });
    setTitle("");
    load();
  };

  return (
    <div className="card p-3 shadow">
      <h3 className="text-success">Courses</h3>

      {/* Add Course */}
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Enter course name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn btn-success" onClick={addCourse}>
          Add
        </button>
      </div>

      {/* Course List */}
      <ul className="list-group">
        {courses.map((c) => (
          <li className="list-group-item" key={c._id}>
            <strong>{c.title}</strong>

            {/* MANY TO MANY REVERSE */}
            <div className="mt-2">
              <small className="text-muted">Students:</small>
              <ul>
                {c.students.map((s) => (
                  <li key={s._id}>{s.name}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}