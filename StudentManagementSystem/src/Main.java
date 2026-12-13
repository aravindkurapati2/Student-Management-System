import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        StudentDAO dao = new StudentDAO();
        Scanner scanner = new Scanner(System.in);
        boolean running = true;

        while (running) {
            printMenu();
            int choice = readInt(scanner, "Enter your choice: ");

            switch (choice) {
                case 1:
                    handleAddStudent(scanner, dao);
                    break;

                case 2:
                    dao.viewAllStudents();
                    break;

                case 3:
                    handleSearchStudent(scanner, dao);
                    break;

                case 4:
                    handleUpdateStudent(scanner, dao);
                    break;

                case 5:
                    handleDeleteStudent(scanner, dao);
                    break;

                case 6:
                    int total = dao.getTotalStudents();
                    if (total >= 0) {
                        System.out.println("Total Students: " + total);
                    }
                    break;

                case 7:
                    System.out.println("Exiting Student Management System. Goodbye!");
                    running = false;
                    break;

                default:
                    System.out.println("Invalid choice! Please enter a number between 1 and 7.");
            }
        }

        scanner.close();
    }

    private static void printMenu() {
        System.out.println("\n===== STUDENT MANAGEMENT SYSTEM =====\n");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search Student");
        System.out.println("4. Update Student");
        System.out.println("5. Delete Student");
        System.out.println("6. Total Students");
        System.out.println("7. Exit");
        System.out.println();
    }

    private static void handleAddStudent(Scanner scanner, StudentDAO dao) {
        int id = readPositiveId(scanner, "Enter Student ID: ", dao);
        if (dao.searchStudentById(id) != null) {
            System.out.println("Error: A student with ID " + id + " already exists.");
            return;
        }

        String name = readNonEmptyString(scanner, "Enter Student Name: ", "Student name", dao);
        String email = readValidEmail(scanner, "Enter Student Email: ", dao);
        String course = readNonEmptyString(scanner, "Enter Student Course: ", "Course", dao);

        Student student = new Student(id, name, email, course);
        dao.addStudent(student);
    }

    private static void handleSearchStudent(Scanner scanner, StudentDAO dao) {
        System.out.println("\nSearch Student By:");
        System.out.println("1. Student ID");
        System.out.println("2. Student Name");
        int searchChoice = readInt(scanner, "Enter your choice: ");

        switch (searchChoice) {
            case 1:
                int id = readPositiveId(scanner, "Enter Student ID to search: ", dao);
                Student student = dao.searchStudentById(id);
                if (student != null) {
                    System.out.println("\n--- Student Found ---");
                    student.displayDetails();
                } else {
                    System.out.println("Student with ID " + id + " not found.");
                }
                break;

            case 2:
                String name = readNonEmptyString(scanner, "Enter Student Name to search: ", "Search name", dao);
                dao.searchStudentsByName(name);
                break;

            default:
                System.out.println("Invalid search choice! Please enter 1 or 2.");
        }
    }

    private static void handleUpdateStudent(Scanner scanner, StudentDAO dao) {
        int id = readPositiveId(scanner, "Enter Student ID to update: ", dao);
        Student existing = dao.searchStudentById(id);
        if (existing == null) {
            System.out.println("Student with ID " + id + " not found.");
            return;
        }

        System.out.println("\nCurrent Student Details:");
        existing.displayDetails();

        String newName = readNonEmptyString(scanner, "Enter New Name: ", "Updated name", dao);
        String newEmail = readValidEmail(scanner, "Enter New Email: ", dao);
        String newCourse = readNonEmptyString(scanner, "Enter New Course: ", "Updated course", dao);

        Student updatedStudent = new Student(id, newName, newEmail, newCourse);
        dao.updateStudent(updatedStudent);
    }

    private static void handleDeleteStudent(Scanner scanner, StudentDAO dao) {
        int id = readPositiveId(scanner, "Enter Student ID to delete: ", dao);
        Student existing = dao.searchStudentById(id);
        if (existing == null) {
            System.out.println("Failed to delete: Student with ID " + id + " not found.");
            return;
        }

        System.out.println("\nStudent Record Found:");
        existing.displayDetails();

        System.out.print("Are you sure you want to delete this student? (yes/no): ");
        String confirm = scanner.nextLine().trim().toLowerCase();

        if (confirm.equals("yes") || confirm.equals("y")) {
            dao.deleteStudent(id);
        } else {
            System.out.println("Deletion cancelled. Student record was not deleted.");
        }
    }

    private static int readInt(Scanner scanner, String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine().trim();
            try {
                return Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.println("Invalid input! Please enter a valid number.");
            }
        }
    }

    private static int readPositiveId(Scanner scanner, String prompt, StudentDAO dao) {
        while (true) {
            int id = readInt(scanner, prompt);
            if (dao.isValidId(id)) {
                return id;
            }
            System.out.println("Error: Student ID must be a positive number.");
        }
    }

    private static String readNonEmptyString(Scanner scanner, String prompt, String fieldName, StudentDAO dao) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine();
            if (dao.isNotBlank(input)) {
                return input.trim();
            }
            System.out.println("Error: " + fieldName + " cannot be empty.");
        }
    }

    private static String readValidEmail(Scanner scanner, String prompt, StudentDAO dao) {
        while (true) {
            System.out.print(prompt);
            String email = scanner.nextLine();
            if (dao.isValidEmail(email)) {
                return email.trim();
            }
            System.out.println("Error: Invalid email format. Please enter a valid email (e.g., name@example.com).");
        }
    }
}
