function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => {
        if (!res.ok) {
            alert("Login failed");
            throw new Error("Login failed");
        }
        return res.json();
    })
    .then(data => {
        // ✅ SAVE AUTH DATA
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("role", data.user.role);

        // ✅ REDIRECT
        window.location.href = "events.html";
    })
    .catch(err => {
        console.error(err);
        alert("Login error");
    });
}
