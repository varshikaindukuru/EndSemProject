export function getUsers() {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  return Array.isArray(users) ? users : [];
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

export function signupUser({ name, email, password }) {
  const users = getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) throw new Error("User already exists");

  users.push({ id: Date.now(), name, email, password }); // demo (plain password)
  saveUsers(users);

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUserEmail", email);
}

export function loginUser({ email, password }) {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) throw new Error("Invalid email or password");

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUserEmail", user.email);
}

export function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUserEmail");
}

export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}