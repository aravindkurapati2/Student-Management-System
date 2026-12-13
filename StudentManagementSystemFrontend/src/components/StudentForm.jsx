import { useState } from "react";
import { addStudent } from "../services/studentService";
import "./StudentForm.css";

function StudentForm({ onStudentAdded }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function validateForm() {
    const trimmedId = id.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCourse = course.trim();

    if (!trimmedId || !trimmedName || !trimmedEmail || !trimmedCourse) {
      return "All fields (Student ID, Name, Email, and Course) are required.";
    }

    const parsedId = Number(trimmedId);
    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      return "Student ID must be a positive whole number.";
    }

    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address (for example, name@example.com).";
    }

    return "";
  }

  function clearMessages() {
    if (errorMessage) setErrorMessage("");
    if (successMessage) setSuccessMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const newStudent = {
      id: Number(id.trim()),
      name: name.trim(),
      email: email.trim(),
      course: course.trim(),
    };

    setSubmitting(true);

    try {
      const savedStudent = await addStudent(newStudent);

      setId("");
      setName("");
      setEmail("");
      setCourse("");
      setSuccessMessage(
        `Student "${savedStudent.name}" (ID: ${savedStudent.id}) added successfully!`
      );

      if (onStudentAdded) {
        await onStudentAdded();
      }
    } catch (err) {
      if (err instanceof TypeError || err.message === "Failed to fetch") {
        setErrorMessage(
          "Unable to connect to the backend server. Please ensure Spring Boot is running at http://localhost:8080."
        );
      } else {
        setErrorMessage(err.message || "Failed to add student. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="add-student" className="saas-card form-section">
      <div className="card-header">
        <div>
          <h2 className="card-title">Add New Student</h2>
          <p className="card-subtitle">
            Register a new student record in the MySQL database
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="form-alert form-alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="form-alert form-alert-success" role="status">
          {successMessage}
        </div>
      )}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="student-id">Student ID</label>
            <input
              id="student-id"
              type="number"
              min="1"
              step="1"
              placeholder="e.g. 101"
              value={id}
              onChange={(e) => {
                setId(e.target.value);
                clearMessages();
              }}
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              placeholder="e.g. Aravind"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearMessages();
              }}
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-email">Email Address</label>
            <input
              id="student-email"
              type="email"
              placeholder="e.g. aravind@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearMessages();
              }}
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-course">Course</label>
            <input
              id="student-course"
              type="text"
              placeholder="e.g. Java Full Stack Development"
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                clearMessages();
              }}
              disabled={submitting}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button" disabled={submitting}>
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
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>{submitting ? "Adding Student..." : "Add Student"}</span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
