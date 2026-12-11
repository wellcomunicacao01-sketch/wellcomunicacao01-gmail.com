const form = document.getElementById("login-form");
const password = document.getElementById("password");
const toggle = document.getElementById("toggle-password");
const error = document.getElementById("form-error");

toggle.addEventListener("click", () => {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  toggle.setAttribute("aria-label", show ? "Ocultar senha" : "Mostrar senha");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.email.value.trim();

  if (!email || !form.email.checkValidity()) {
    error.textContent = "Informe um email válido.";
    return;
  }
  if (!password.value) {
    error.textContent = "Informe sua senha.";
    return;
  }

  error.textContent = "";
  // Integração com o backend de autenticação entra aqui.
  console.log("Login:", email);
});
