// Save user info (after login)
export function setUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// Get current logged-in user (used in ProtectedRoute and UI)
export function getUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user || null;
  } catch (err) {
    console.error("Failed to parse user from localStorage", err);
    return null;
  }
}

// Remove user info (used in logout)
export function clearUser() {
  localStorage.removeItem("user");
}

// Get auth token (if backend sends it during login)
export function getToken() {
  return localStorage.getItem("token") || null;
}

// Save auth token (optional: for future secure API requests)
export function setToken(token) {
  localStorage.setItem("token", token);
}

// Clear token on logout
export function clearToken() {
  localStorage.removeItem("token");
}
