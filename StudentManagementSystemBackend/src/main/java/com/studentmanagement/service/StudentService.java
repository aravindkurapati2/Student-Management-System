package com.studentmanagement.service;

import com.studentmanagement.entity.Student;
import com.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student addStudent(Student student) {
        if (student == null) {
            throw new IllegalArgumentException("Student data cannot be null.");
        }
        validateId(student.getId());
        validateStudentDetails(student);

        if (studentRepository.existsById(student.getId())) {
            throw new IllegalArgumentException("A student with ID " + student.getId() + " already exists.");
        }

        student.setName(student.getName().trim());
        student.setEmail(student.getEmail().trim());
        student.setCourse(student.getCourse().trim());

        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer id) {
        validateId(id);
        return studentRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Student with ID " + id + " not found."));
    }

    public Student updateStudent(Integer id, Student updatedStudent) {
        validateId(id);
        validateStudentDetails(updatedStudent);

        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Cannot update: Student with ID " + id + " not found."));

        existingStudent.setName(updatedStudent.getName().trim());
        existingStudent.setEmail(updatedStudent.getEmail().trim());
        existingStudent.setCourse(updatedStudent.getCourse().trim());

        return studentRepository.save(existingStudent);
    }

    public void deleteStudent(Integer id) {
        validateId(id);
        if (!studentRepository.existsById(id)) {
            throw new NoSuchElementException("Cannot delete: Student with ID " + id + " not found.");
        }
        studentRepository.deleteById(id);
    }

    private void validateId(Integer id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Student ID must be a positive number.");
        }
    }

    private void validateStudentDetails(Student student) {
        if (student == null) {
            throw new IllegalArgumentException("Student data cannot be null.");
        }
        requireNonBlank(student.getName(), "Student name");
        requireNonBlank(student.getEmail(), "Student email");
        requireNonBlank(student.getCourse(), "Course");
    }

    private void requireNonBlank(String value, String fieldName) {
        if (value == null || value.trim().isEmpty()) {
            throw new IllegalArgumentException(fieldName + " cannot be blank.");
        }
    }
}
