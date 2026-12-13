import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {
    private static final String URL = "jdbc:mysql://localhost:3306/student_management";
    private static final String USER = getEnvOrDefault("DB_USER", "root");
    private static final String PASSWORD = getEnvOrDefault("DB_PASSWORD", "YOUR_MYSQL_PASSWORD");

    private static String getEnvOrDefault(String key, String defaultValue) {
        String value = System.getenv(key);
        return (value != null && !value.trim().isEmpty()) ? value : defaultValue;
    }

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }

    public static void main(String[] args) {
        System.out.println("Attempting to connect to MySQL database...");

        try (Connection connection = getConnection()) {
            if (connection != null && !connection.isClosed()) {
                System.out.println("Connected to MySQL 'student_management' database successfully!");
            }
        } catch (SQLException e) {
            System.out.println("Database connection failed!");
            System.out.println("Error message: " + e.getMessage());
            System.out.println("SQLState     : " + e.getSQLState());
            System.out.println("Error code   : " + e.getErrorCode());
        }
    }
}
