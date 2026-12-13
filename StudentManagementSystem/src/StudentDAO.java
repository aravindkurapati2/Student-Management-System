import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.SQLIntegrityConstraintViolationException;

public class StudentDAO {

    public boolean isValidId(int id) {
        return id > 0;
    }

    public boolean isNotBlank(String value) {
        return value != null && !value.trim().isEmpty();
    }

    public boolean isValidEmail(String email) {
        if (!isNotBlank(email)) {
            return false;
        }
        String emailRegex = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";
        return email.trim().matches(emailRegex);
    }

    private Student mapRowToStudent(ResultSet rs) throws SQLException {
        int id = rs.getInt("id");
        String name = rs.getString("name");
        String email = rs.getString("email");
        String course = rs.getString("course");
        return new Student(id, name, email, course);
    }

    private boolean validateStudentFields(Student student) {
        if (student == null) {
            System.out.println("Error: Student data cannot be empty.");
            return false;
        }
        if (!isValidId(student.getId())) {
            System.out.println("Error: Student ID must be a positive number.");
            return false;
        }
        if (!isNotBlank(student.getName())) {
            System.out.println("Error: Student name cannot be empty.");
            return false;
        }
        if (!isValidEmail(student.getEmail())) {
            System.out.println("Error: Invalid email format.");
            return false;
        }
        if (!isNotBlank(student.getCourse())) {
            System.out.println("Error: Course cannot be empty.");
            return false;
        }
        return true;
    }

    public boolean addStudent(Student student) {
        if (!validateStudentFields(student)) {
            return false;
        }

        String sql = "INSERT INTO students (id, name, email, course) VALUES (?, ?, ?, ?)";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, student.getId());
            pstmt.setString(2, student.getName().trim());
            pstmt.setString(3, student.getEmail().trim());
            pstmt.setString(4, student.getCourse().trim());

            int rowsInserted = pstmt.executeUpdate();
            if (rowsInserted > 0) {
                System.out.println("Student added to database successfully!");
                return true;
            }
        } catch (SQLIntegrityConstraintViolationException e) {
            System.out.println("Error: A student with ID " + student.getId() + " already exists.");
        } catch (SQLException e) {
            System.out.println("Database error while adding student: " + e.getMessage());
        }

        return false;
    }

    public void viewAllStudents() {
        String sql = "SELECT id, name, email, course FROM students ORDER BY id";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {

            boolean hasRecords = false;
            while (rs.next()) {
                if (!hasRecords) {
                    System.out.println("\n========= ALL STUDENT RECORDS =========");
                    hasRecords = true;
                }
                Student student = mapRowToStudent(rs);
                student.displayDetails();
            }

            if (!hasRecords) {
                System.out.println("No student records found.");
            }
        } catch (SQLException e) {
            System.out.println("Database error while retrieving students: " + e.getMessage());
        }
    }

    public Student searchStudentById(int id) {
        if (!isValidId(id)) {
            System.out.println("Error: Student ID must be a positive number.");
            return null;
        }

        String sql = "SELECT id, name, email, course FROM students WHERE id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, id);

            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapRowToStudent(rs);
                }
            }
        } catch (SQLException e) {
            System.out.println("Database error while searching student: " + e.getMessage());
        }

        return null;
    }

    public void searchStudentsByName(String name) {
        if (!isNotBlank(name)) {
            System.out.println("Error: Search name cannot be empty.");
            return;
        }

        String sql = "SELECT id, name, email, course FROM students WHERE LOWER(name) LIKE ? ORDER BY id";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, "%" + name.trim().toLowerCase() + "%");

            try (ResultSet rs = pstmt.executeQuery()) {
                int matchCount = 0;
                while (rs.next()) {
                    if (matchCount == 0) {
                        System.out.println("\n--- Matching Student(s) ---");
                    }
                    Student student = mapRowToStudent(rs);
                    student.displayDetails();
                    matchCount++;
                }

                if (matchCount == 0) {
                    System.out.println("No students found matching name: " + name.trim());
                } else {
                    System.out.println("Total matches found: " + matchCount);
                }
            }
        } catch (SQLException e) {
            System.out.println("Database error while searching by name: " + e.getMessage());
        }
    }

    public boolean updateStudent(Student student) {
        if (!validateStudentFields(student)) {
            return false;
        }

        String sql = "UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, student.getName().trim());
            pstmt.setString(2, student.getEmail().trim());
            pstmt.setString(3, student.getCourse().trim());
            pstmt.setInt(4, student.getId());

            int rowsUpdated = pstmt.executeUpdate();
            if (rowsUpdated > 0) {
                System.out.println("Student details updated successfully!");
                return true;
            } else {
                System.out.println("Student with ID " + student.getId() + " not found.");
            }
        } catch (SQLException e) {
            System.out.println("Database error while updating student: " + e.getMessage());
        }

        return false;
    }

    public boolean deleteStudent(int id) {
        if (!isValidId(id)) {
            System.out.println("Error: Student ID must be a positive number.");
            return false;
        }

        String sql = "DELETE FROM students WHERE id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, id);

            int rowsDeleted = pstmt.executeUpdate();
            if (rowsDeleted > 0) {
                System.out.println("Student deleted successfully!");
                return true;
            } else {
                System.out.println("Failed to delete: Student with ID " + id + " not found.");
            }
        } catch (SQLException e) {
            System.out.println("Database error while deleting student: " + e.getMessage());
        }

        return false;
    }

    public int getTotalStudents() {
        String sql = "SELECT COUNT(*) AS total FROM students";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {

            if (rs.next()) {
                return rs.getInt("total");
            }
        } catch (SQLException e) {
            System.out.println("Database error while counting students: " + e.getMessage());
        }

        return -1;
    }
}
