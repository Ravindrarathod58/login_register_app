const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const successMessage = document.getElementById("successMessage");
const loginBtn = document.getElementById("loginBtn");
const btnText = document.querySelector(".btn-text");
const loader = document.getElementById("loader");

const togglePassword = document.getElementById("togglePassword");

const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const validatePassword = (p) => p.length >= 8;

const showError = (input, el, msg) => {
  input.classList.add("error");
  input.classList.remove("success");
  el.classList.add("show");
  el.textContent = msg;
};

const showSuccess = (input, el) => {
  input.classList.add("success");
  input.classList.remove("error");
  el.classList.remove("show");
};

togglePassword.addEventListener("click", () => {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});

[email, password].forEach((input) => {
  input.addEventListener("input", () => {
    if (input.classList.contains("error")) {
      input.classList.remove("error");
      const errorEl = document.getElementById(input.id + "Error");
      errorEl.classList.remove("show");
    }
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  let valid = true;
  const emailVal = email.value;
  const passVal = password.value;

  if (!validateEmail(emailVal)) {
    valid = false;
    showError(email, emailError, "Please Enter a valid email address");
  } else {
    showSuccess(email, emailError);
  }

  if (!validatePassword(passVal)) {
    valid = false;
    showError(
      password,
      passwordError,
      "Password must be atleast 8 character long"
    );
  } else {
    showSuccess(password, passwordError);
  }

  if (!valid) return;

  const body = JSON.stringify({
    email: emailVal,
    password: passVal,
  });

  btnText.style.display = "none";
  loader.style.display = "block";
  loginBtn.style.disabled = true;

  successMessage.classList.remove("show");

  try {
    const res = await fetch("api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

    const data = await res.json();
    if (data.status === "success") {
      successMessage.textContent = data.message || "Login Success";
      successMessage.classList.add("show");
      form.reset();
      passwordStrength.classList.remove("show");

      [fullName, email, password, confirmPassword].forEach((input) => {
        input.classList.remove("success");
      });

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 2000);
    } else {
      successMessage.textContent = data.message || "Login Failed";
      successMessage.style.background = "red";
      successMessage.style.border = "1px solid red";
      successMessage.style.color = "white";
      successMessage.classList.add("show");
      successMessage.querySelector("::before")
        ? successMessage.style.setProperty("--icon", "❌")
        : null;
    }
  } catch (e) {
    successMessage.textContent = "Network Error";
    successMessage.style.background = "red";
  } finally {
    btnText.style.display = "inline";
    loader.style.display = "none";
    loginBtn.style.disabled = false;
  }
});
