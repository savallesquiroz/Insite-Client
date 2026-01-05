//const BASE_URL = "http://localhost:5000/api";

// Added the below for testing login -- the base url above was geared for the local environment only, but need to account for CD on render now - Devon
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export async function loginUser({ email, password }) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
    });
    if(!res.ok) {
        // Attempt to part backend error message
        let message = "Login failed";
        try{
            const errorData = await res.json();
            message = errorData.message || message;
        } catch(_) {
            // JSON parsing failed - keep generic message
        }
        throw new Error(message);
    }
    return await res.json();
}

export async function updateUserTheme(userId, theme) {
    const token = localStorage.getItem("token");
    const res = await fetch(`${BASE_URL}/users/${userId}/theme`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ theme }),
    });

    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update theme");
    }

    return await res.json();
}