// authentification.js

const users = [
  {
    email: "admin@bijoux.com",
    password: "admin123",
    role: "admin"
  },
  {
    email: "client@bijoux.com",
    password: "client123",
    role: "client"
  }
];

// ==================== CONNEXION ====================
const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "page.html";
    } else {
      error.textContent = "Email ou mot de passe incorrect";
    }
  });
}

// ==================== AUTH ====================
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function requireAuth() {
  const user = getUser();
  if (!user) {
    window.location.href = "connexion.html";
    return null;
  }
  return user;
}

function requireAdmin() {
  const user = requireAuth();
  if (user && user.role !== "admin") {
    alert("Accès réservé à l’administrateur");
    window.location.href = "page.html";
    return null;
  }
  return user;
}

// ==================== LOGOUT ====================
function logout() {
  localStorage.removeItem("user");
  window.location.href = "page.html";
}
