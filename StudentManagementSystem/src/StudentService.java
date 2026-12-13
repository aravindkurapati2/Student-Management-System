import java.util.ArrayList;

public class StudentService {
    private ArrayList<Student> students = new ArrayList<>();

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

    public Student findStudentById(int id) {
        for (Student student : students) {
            if (student.getId() == id) {
                return student;
            }
        }
        return null;
    }

    public boolean addStudent(Student student) {
        if (student == null) {
            System.out.println("Error: Student data cannot be empty.");
            return false;
        }
        if (!isValidId(student.getId())) {
            System.out.println("Error: Student ID must be a positive number.");
            return false;
        }
        if (findStudentById(student.getId()) != null) {
            System.out.println("Error: A student with ID " + student.getId() + " already exists.");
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

        student.setName(student.getName().trim());
        student.setEmail(student.getEmail().trim());
        student.setCourse(student.getCourse().trim());
        students.add(student);
        System.out.println("Student added successfully!");
        return true;
    }

    public void viewStudents() {
        if (students.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        System.out.println("\n========= ALL STUDENT RECORDS =========");
        for (Student student : students) {
            student.displayDetails();
        }
    }

    public void searchStudentById(int id) {
        if (!isValidId(id)) {
            System.out.println("Error: Student ID must be a positive number.");
            return;
        }

        Student student = findStudentById(id);
        if (student != null) {
            System.out.println("\n--- Student Found ---");
            student.displayDetails();
        } else {
            System.out.println("Student with ID " + id + " not found.");
        }
    }

    public void searchStudentByName(String name) {
        if (!isNotBlank(name)) {
            System.out.println("Error: Search name cannot be empty.");
            return;
        }

        String searchKey = name.trim().toLowerCase();
        ArrayList<Student> matches = new ArrayList<>();

        for (Student student : students) {
            if (student.getName().toLowerCase().contains(searchKey)) {
                matches.add(student);
            }
        }

        if (matches.isEmpty()) {
            System.out.println("No students found matching name: " + name.trim());
            return;
        }

        System.out.println("\n--- Matching Student(s) (" + matches.size() + ") ---");
        for (Student match : matches) {
            match.displayDetails();
        }
    }

    public boolean updateStudent(int id, String newName, String newEmail, String newCourse) {
        if (!isValidId(id)) {
            System.out.println("Error: Student ID must be a positive number.");
            return false;
        }

        Student student = findStudentById(id);
        if (student == null) {
            System.out.println("Student with ID " + id + " not found.");
            return false;
        }

        if (!isNotBlank(newName)) {
            System.out.println("Error: Updated name cannot be empty.");
            return false;
        }
        if (!isValidEmail(newEmail)) {
            System.out.println("Error: Invalid email format.");
            return false;
        }
        if (!isNotBlank(newCourse)) {
            System.out.println("Error: Updated course cannot be empty.");
            return false;
        }

        student.setName(newName.trim());
        student.setEmail(newEmail.trim());
        student.setCourse(newCourse.trim());
        System.out.println("Student details updated successfully!");
        return true;
    }

    public boolean deleteStudent(int id) {
        if (!isValidId(id)) {
            System.out.println("Error: Student ID must be a positive number.");
            return false;
        }

        Student student = findStudentById(id);
        if (student != null) {
            students.remove(student);
            System.out.println("Student deleted successfully!");
            return true;
        }

        System.out.println("Failed to delete: Student with ID " + id + " not found.");
        return false;
    }

    public int getTotalStudents() {
        return students.size();
    }
}
