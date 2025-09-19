// =========================
// API Base URL
// =========================
const API_BASE = "https://localhost:5001/api/Auth"; // ✅ apna backend port check karo


// =========================
// Register API Call
// =========================
async function registerUser(userId, password, role) {
    try {
        const response = await fetch(`${API_BASE}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: userId,
                password: password,
                role: role
            })
        });

        if (!response.ok) {
            const error = await response.text();
            alert("❌ Registration failed: " + error);
            return null;
        }

        const data = await response.json();
        alert("✅ Registration successful!");
        return data;
    } catch (error) {
        console.error("Error during registration:", error);
        alert("⚠️ Something went wrong during registration!");
    }
}


// =========================
// Login API Call
// =========================
async function loginUser(userId, password) {
    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: userId,
                password: password
            })
        });

        if (!response.ok) {
            const error = await response.text();
            alert("❌ Login failed: " + error);
            return null;
        }

        const data = await response.json();
        alert("✅ Login successful!");
        return data;
    } catch (error) {
        console.error("Error during login:", error);
        alert("⚠️ Something went wrong during login!");
    }
}
