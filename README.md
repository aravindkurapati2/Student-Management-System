# Student Management System

A full-stack Student Management System built using **React.js, Java Spring Boot, Spring Data JPA, and MySQL**. This application allows users to manage student records through a modern dashboard and RESTful APIs.

## Features

- Add new student records
- View all enrolled students
- Search students by ID or name
- Update student information
- Delete student records
- Dashboard with total student and course statistics
- Form validation and error handling
- Responsive admin dashboard
- MySQL database integration

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Java 24, Spring Boot |
| ORM | Spring Data JPA, Hibernate |
| Database | MySQL |
| API | RESTful APIs |
| Build Tool | Maven |
| Development Tools | VS Code, MySQL Workbench, Git, GitHub |

## Project Structure

```text
Student-Management-System/
│
├── StudentManagementSystemBackend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── StudentManagementSystemFrontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE student_management;

USE student_management;

CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL
);
```

## Backend Setup

1. Open the backend folder.
2. Configure your MySQL credentials using environment variables.
3. Run the Spring Boot application.

```powershell
$env:DB_USER = "root"
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"

.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

## Frontend Setup

Open another terminal and navigate to the frontend folder.

```powershell
npm.cmd install
npm.cmd run dev
```

Frontend URL:

`http://localhost:5173`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

## Application Architecture

React.js Frontend → Spring Boot REST API → Spring Data JPA → MySQL Database

## Future Enhancements

- Student authentication and authorization
- Pagination and sorting
- Course management
- Deployment to cloud platforms

## Author

**Aravind Kurapati**

GitHub: [aravindkurapati2](https://github.com/aravindkurapati2)

---

If you find this project useful, feel free to explore the repository!
