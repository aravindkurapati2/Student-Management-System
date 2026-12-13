import { useEffect, useState } from "react";
import {
  deleteStudent,
  getAllStudents,
  updateStudent,
} from "../services/studentService";
import SearchBar from "./SearchBar";
import StudentForm from "./StudentForm";
import "./Dashboard.css";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeNav, setActiveNav] = useState("overview");

  // Action feedback banners for Edit / Delete
  const [actionSuccess, setActionSuccess] = useState("");
  const [actionError, setActionError] = useState("");

  // Edit modal state
  const [editingStudent, setEditingStudent] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editCourse, setEditCourse] = useState("");
  const [editError, setEditError] = useState("");
  const [updating, setUpdating] = useState(false);

  // Delete confirmation modal state
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function loadStudents() {
    setLoading(true);
    setError("");

    try {
      const data = await getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err instanceof TypeError || err.message === "Failed to fetch") {
        setError(
          "Unable to connect to the backend server. Please ensure Spring Boot is running at http://localhost:8080."
        );
      } else {
        setError(err.message || "An unexpected error occurred while fetching students.");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function clearActionMessages() {
    if (actionSuccess) setActionSuccess("");
    if (actionError) setActionError("");
  }

  async function handleStudentAdded() {
    clearActionMessages();
    await loadStudents();
  }

  function handleEditClick(student) {
    clearActionMessages();
    setEditingStudent(student);
    setEditName(student.name);
    setEditEmail(student.email);
    setEditCourse(student.course);
    setEditError("");
  }

  function handleCloseEditModal() {
    if (updating) return;
    setEditingStudent(null);
    setEditError("");
  }

  function validateEditForm() {
    const trimmedName = editName.trim();
    const trimmedEmail = editEmail.trim();
    const trimmedCourse = editCourse.trim();

    if (!trimmedName || !trimmedEmail || !trimmedCourse) {
      return "Name, Email, and Course are required.";
    }

    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address (for example, name@example.com).";
    }

    return "";
  }

  async function handleEditSubmit(event) {
    event.preventDefault();
    if (!editingStudent || updating) return;

    setEditError("");
    const validationError = validateEditForm();
    if (validationError) {
      setEditError(validationError);
      return;
    }

    const updatedPayload = {
      id: editingStudent.id,
      name: editName.trim(),
      email: editEmail.trim(),
      course: editCourse.trim(),
    };

    setUpdating(true);

    try {
      const saved = await updateStudent(editingStudent.id, updatedPayload);
      setEditingStudent(null);
      setActionSuccess(
        `Student "${saved.name}" (ID: ${saved.id}) updated successfully!`
      );
      await loadStudents();
    } catch (err) {
      if (err instanceof TypeError || err.message === "Failed to fetch") {
        setEditError(
          "Unable to connect to the backend server. Please ensure Spring Boot is running at http://localhost:8080."
        );
      } else {
        setEditError(err.message || "Failed to update student.");
      }
    } finally {
      setUpdating(false);
    }
  }

  function handleDeleteClick(student) {
    clearActionMessages();
    setDeletingStudent(student);
  }

  function handleCloseDeleteModal() {
    if (deleting) return;
    setDeletingStudent(null);
  }

  async function handleConfirmDelete() {
    if (!deletingStudent || deleting) return;

    const target = deletingStudent;
    setDeleting(true);

    try {
      await deleteStudent(target.id);
      setDeletingStudent(null);
      setActionSuccess(
        `Student "${target.name}" (ID: ${target.id}) deleted successfully!`
      );
      await loadStudents();
    } catch (err) {
      setDeletingStudent(null);
      if (err instanceof TypeError || err.message === "Failed to fetch") {
        setActionError(
          "Unable to connect to the backend server. Please ensure Spring Boot is running at http://localhost:8080."
        );
      } else {
        setActionError(err.message || "Failed to delete student.");
      }
    } finally {
      setDeleting(false);
    }
  }

  const trimmedQuery = searchTerm.trim().toLowerCase();
  const filteredStudents = trimmedQuery
    ? students.filter((student) => {
        const matchesId = String(student.id).includes(trimmedQuery);
        const matchesName = student.name.toLowerCase().includes(trimmedQuery);
        return matchesId || matchesName;
      })
    : students;

  const totalCourses = new Set(
    students
      .map((student) => (student.course || "").trim().toLowerCase())
      .filter(Boolean)
  ).size;

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Sidebar Navigation">
        <div className="sidebar-brand">
          <div className="brand-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-name">EduAdmin</span>
            <span className="brand-tag">Academic Portal</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a
            href="#overview"
            className={`nav-link ${activeNav === "overview" ? "active" : ""}`}
            onClick={() => setActiveNav("overview")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Overview</span>
          </a>

          <a
            href="#add-student"
            className={`nav-link ${activeNav === "add" ? "active" : ""}`}
            onClick={() => setActiveNav("add")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            <span>Add Student</span>
          </a>

          <a
            href="#student-directory"
            className={`nav-link ${activeNav === "directory" ? "active" : ""}`}
            onClick={() => setActiveNav("directory")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Student Directory</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="stack-badge">
            <span className="stack-dot" aria-hidden="true" />
            <span>Spring Boot · MySQL</span>
          </div>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-title-group">
            <h1 className="topbar-title">Student Management System</h1>
            <p className="topbar-subtitle">
              Manage enrolled students, courses, and academic records
            </p>
          </div>
          <button
            type="button"
            className="refresh-button"
            onClick={() => {
              clearActionMessages();
              loadStudents();
            }}
            disabled={loading || updating || deleting}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            <span>{loading ? "Refreshing..." : "Refresh Data"}</span>
          </button>
        </header>

        <main className="main-content">
          <section id="overview" className="stats-grid" aria-label="Dashboard Statistics">
            <div className="stat-card">
              <div className="stat-card-body">
                <span className="stat-label">Total Students</span>
                <span className="stat-value">{loading ? "..." : students.length}</span>
                <span className="stat-caption">Enrolled records in database</span>
              </div>
              <div className="stat-icon stat-icon-indigo" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-body">
                <span className="stat-label">Total Courses</span>
                <span className="stat-value">{loading ? "..." : totalCourses}</span>
                <span className="stat-caption">Distinct active courses</span>
              </div>
              <div className="stat-icon stat-icon-emerald" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
            </div>
          </section>

          <StudentForm onStudentAdded={handleStudentAdded} />

          <section id="student-directory" className="table-section">
            <div className="card-header">
              <div>
                <h2 className="card-title">Student Directory</h2>
                <p className="card-subtitle">
                  Search, update, or remove enrolled student records
                </p>
              </div>
              {!loading && !error && (
                <span className="record-count-pill">
                  {students.length} {students.length === 1 ? "Record" : "Records"}
                </span>
              )}
            </div>

            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onClear={() => setSearchTerm("")}
              totalCount={students.length}
              matchCount={filteredStudents.length}
            />

            {actionSuccess && (
              <div className="status-box status-success" role="status">
                <span>{actionSuccess}</span>
                <button
                  type="button"
                  className="banner-dismiss"
                  onClick={() => setActionSuccess("")}
                  aria-label="Dismiss success message"
                >
                  ×
                </button>
              </div>
            )}

            {actionError && (
              <div className="status-box status-error" role="alert">
                <span>{actionError}</span>
                <button
                  type="button"
                  className="banner-dismiss"
                  onClick={() => setActionError("")}
                  aria-label="Dismiss error message"
                >
                  ×
                </button>
              </div>
            )}

            {loading && (
              <div className="status-box status-loading">
                Loading students from the server...
              </div>
            )}

            {!loading && error && (
              <div className="status-box status-error" role="alert">
                <p>{error}</p>
              </div>
            )}

            {!loading && !error && students.length === 0 && (
              <div className="status-box status-empty">No students found</div>
            )}

            {!loading && !error && students.length > 0 && filteredStudents.length === 0 && (
              <div className="status-box status-empty">No matching students found</div>
            )}

            {!loading && !error && filteredStudents.length > 0 && (
              <div className="table-responsive">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Course</th>
                      <th className="th-actions">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td className="cell-id">
                          <span className="id-pill">#{student.id}</span>
                        </td>
                        <td className="cell-name">{student.name}</td>
                        <td className="cell-email">{student.email}</td>
                        <td>
                          <span className="course-badge">{student.course}</span>
                        </td>
                        <td className="cell-actions">
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="btn-edit"
                              onClick={() => handleEditClick(student)}
                              disabled={updating || deleting}
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                              </svg>
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              className="btn-delete"
                              onClick={() => handleDeleteClick(student)}
                              disabled={updating || deleting}
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6" />
                                <path d="M14 11v6" />
                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                              </svg>
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>

      {editingStudent && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-modal-title"
        >
          <div className="modal-card">
            <div className="modal-header">
              <div>
                <h2 id="edit-modal-title" className="modal-title">
                  Edit Student
                </h2>
                <p className="modal-subtitle">
                  Update details for student #{editingStudent.id}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={handleCloseEditModal}
                disabled={updating}
                aria-label="Close edit modal"
              >
                ×
              </button>
            </div>

            {editError && (
              <div className="status-box status-error modal-alert" role="alert">
                {editError}
              </div>
            )}

            <form className="modal-form" onSubmit={handleEditSubmit} noValidate>
              <div className="modal-field">
                <label htmlFor="edit-student-id">Student ID (Read-Only)</label>
                <input
                  id="edit-student-id"
                  type="text"
                  value={editingStudent.id}
                  readOnly
                  className="input-readonly"
                />
              </div>

              <div className="modal-field">
                <label htmlFor="edit-student-name">Name</label>
                <input
                  id="edit-student-name"
                  type="text"
                  value={editName}
                  onChange={(e) => {
                    setEditName(e.target.value);
                    if (editError) setEditError("");
                  }}
                  disabled={updating}
                />
              </div>

              <div className="modal-field">
                <label htmlFor="edit-student-email">Email</label>
                <input
                  id="edit-student-email"
                  type="email"
                  value={editEmail}
                  onChange={(e) => {
                    setEditEmail(e.target.value);
                    if (editError) setEditError("");
                  }}
                  disabled={updating}
                />
              </div>

              <div className="modal-field">
                <label htmlFor="edit-student-course">Course</label>
                <input
                  id="edit-student-course"
                  type="text"
                  value={editCourse}
                  onChange={(e) => {
                    setEditCourse(e.target.value);
                    if (editError) setEditError("");
                  }}
                  disabled={updating}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={handleCloseEditModal}
                  disabled={updating}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-save"
                  disabled={updating}
                >
                  {updating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deletingStudent && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="modal-card modal-card-sm">
            <div className="modal-header">
              <div className="delete-header-group">
                <div className="delete-warning-icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <h2 id="delete-modal-title" className="modal-title">
                  Confirm Delete
                </h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={handleCloseDeleteModal}
                disabled={deleting}
                aria-label="Close delete confirmation"
              >
                ×
              </button>
            </div>
            <p className="modal-message">
              Are you sure you want to delete student{" "}
              <strong>{deletingStudent.name}</strong> (ID:{" "}
              <strong>#{deletingStudent.id}</strong>)? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={handleCloseDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-confirm-delete"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Student"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
