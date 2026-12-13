const API_BASE_URL = "http://localhost:8080/api/students";

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData && errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData && errorData.error) {
        errorMessage = errorData.error;
      }
    } catch {
      // Response body was empty or not JSON; keep the HTTP status error message.
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getAllStudents() {
  const response = await fetch(API_BASE_URL);
  return handleResponse(response);
}

export async function getStudentById(id) {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`);
  return handleResponse(response);
}

export async function addStudent(student) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  return handleResponse(response);
}

export async function updateStudent(id, student) {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  return handleResponse(response);
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
