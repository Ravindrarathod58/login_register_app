const form = document.getElementById("registerForm");
const fullName = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const termsError = document.getElementById("termsError");

const successMessage = document.getElementById("successMessage");
const registerBtn = document.getElementById("registerBtn");
const btnText = document.querySelector(".btn-text");
const loader = document.getElementById("loader");

const strengthBarFill = document.getElementById("strengthBarFill");
const strengthText = document.getElementById("strengthText");
const passwordStrength = document.getElementById("passwordStrength");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const validateName = (n) => n.trim().length >= 2;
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

const calculatePasswordStrenght = (pass) => {
  let strength = 0;
  if (pass.length >= 8) strength++;
  if (pass >= 12) strength++;
  if (/[a-z]/.test(pass)) strength++;
  if (/[A-Z]/.test(pass)) strength++;
  if (/[0-9]/.test(pass)) strength++;
  if (/[^a-zA-Z0-9]/.test(pass)) strength++;

  return strength;
};

password.addEventListener("input", () => {
  const val = password.value;
  if (val.length > 0) {
    passwordStrength.classList.add("show");
    const strength = calculatePasswordStrenght(val);
    strengthBarFill.classList = "strength-bar-fill";

    if (strength <= 2) {
      strengthBarFill.classList.add("weak");
      strengthText.textContent = "Weak Password";
      strengthText.style.color = "#ef4444";
    } else if (strength <= 3) {
      strengthBarFill.classList.add("medium");
      strengthText.textContent = "Medium Password";
      strengthText.style.color = "#f59e0b";
    } else {
      strengthBarFill.classList.add("strong");
      strengthText.textContent = "Strong Password";
      strengthText.style.color = "#10b981";
    }
  } else {
    passwordStrength.classList.remove("show");
  }
});

togglePassword.addEventListener("click", () => {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});

toggleConfirmPassword.addEventListener("click", () => {
  const type = confirmPassword.type === "password" ? "text" : "password";
  confirmPassword.type = type;
  toggleConfirmPassword.textContent = type === "password" ? "👁️" : "🙈";
});

[fullName, email, password, confirmPassword].forEach((input) => {
  input.addEventListener("input", () => {
    if (input.classList.contains("error")) {
      input.classList.remove("error");
      const errorEl = document.getElementById(input.id + "Error");
      errorEl.classList.remove("show");
    }
  });
});

terms.addEventListener("change", () => {
  if (terms.checked) {
    termsError.classList.remove("show");
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  let valid = true;
  const nameVal = fullName.value;
  const emailVal = email.value;
  const passVal = password.value;
  const confPassVal = confirmPassword.value;
 
  if (!validateName(nameVal)) {
    valid = false;
    showError(fullName, nameError, "Name must be atleast 2 characters");
  } else {
    showSuccess(fullName, nameError);
  }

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

  if (passVal !== confPassVal) {
    valid = false;
    showError(confirmPassword, confirmPasswordError, "Password do not match");
  } else {
    showSuccess(confirmPassword, confirmPasswordError);
  }

  if (!terms.checked) {
    termsError.textContent = "Please accept the terms and conditions";
    termsError.classList.add("show");
    valid = false;
  } else {
    termsError.classList.remove("show");
  }

  if (!valid) return;

  const body = JSON.stringify({
    fullName: nameVal,
    email: emailVal,
    password: passVal,
  });

  btnText.style.display = "none";
  loader.style.display = "block";
  registerBtn.style.disabled = true;

  successMessage.classList.remove("show");

  try {
    const res = await fetch("api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

    const data = await res.json();
    if (data.status === "success") {
      successMessage.textContent = data.message || "Account Created";
      successMessage.classList.add("show");
      form.reset();
      passwordStrength.classList.remove("show");

      [fullName, email, password, confirmPassword].forEach((input) => {
        input.classList.remove("success");
      });

      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    } else {
			 successMessage.textContent = data.message || "Account Created";
			 successMessage.style.background = "red";
			 successMessage.style.border = '1px solid red';
			 successMessage.style.color="white";
		     successMessage.classList.add("show");
			 successMessage.querySelector("::before") ? successMessage.style.setProperty('--icon','❌') : null;
    }
  } catch (e) {
    successMessage.textContent = "Network Error";
    successMessage.style.background = "red";
  } finally {
    btnText.style.display = "inline";
    loader.style.display = "none";
    registerBtn.style.disabled = false;
  }
});
