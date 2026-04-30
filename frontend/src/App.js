import React from "react";
import StudentsPage from "./pages/StudentsPage";
import CoursesPage from "./pages/CoursesPage";
import Welcome from "./components/Welcome";

function App() {
  return (
    <div className="container mt-4">
      <Welcome />

      <div className="row mt-4">
        <div className="col-md-6">
          <StudentsPage />
        </div>

        <div className="col-md-6">
          <CoursesPage />
        </div>
      </div>
    </div>
  );
}

export default App;