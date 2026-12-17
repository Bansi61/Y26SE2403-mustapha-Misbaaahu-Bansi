
(function () {
  "use strict";

  var ACCOUNTS = [
    {
      email: "misbah@bansigmail.com",
      password: "bansi123",
      name: "Misbah Bansi",
      role: "Administrator",
      initials: "A"
    },
   
  ];

  var form = document.getElementById("login-form");
  var email = document.getElementById("login-email");
  var password = document.getElementById("login-password");
  var toggle = document.getElementById("toggle-password");
  var error = document.getElementById("login-error");

  if (!form || !email || !password || !toggle || !error) return;

  try {
    var current = JSON.parse(sessionStorage.getItem("bansi-user") || "null");
    if (current && current.email) {
      window.location.replace("index.html");
      return;
    }
  } catch (storageError) {
  }

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  function findAccount(emailValue, passwordValue) {
    var wanted = emailValue.toLowerCase();

    for (var index = 0; index < ACCOUNTS.length; index += 1) {
      var account = ACCOUNTS[index];

      if (account.email === wanted && account.password === passwordValue) {
        return account;
      }
    }

    return null;
  }

  toggle.addEventListener("click", function () {
    var isHidden = password.type === "password";

    password.type = isHidden ? "text" : "password";
    toggle.textContent = isHidden ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", String(isHidden));

    password.focus();
  });

  var demoButtons = document.querySelectorAll(".demo-account[data-email]");

  Array.prototype.forEach.call(demoButtons, function (button) {
    button.addEventListener("click", function () {
      email.value = button.getAttribute("data-email") || "";
      password.value = button.getAttribute("data-password") || "";
      password.type = "password";
      toggle.textContent = "Show";
      toggle.setAttribute("aria-pressed", "false");
      error.hidden = true;

      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    error.hidden = true;

    var emailValue = email.value.trim();
    var passwordValue = password.value;

    if (!emailValue || !passwordValue) {
      showError("Please enter both your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      showError("Please enter a valid email address.");
      return;
    }

    var account = findAccount(emailValue, passwordValue);

    if (!account) {
      showError("Incorrect email or password. Use one of the demo logins below.");
      return;
    }

    try {
      sessionStorage.setItem("bansi-user", JSON.stringify({
        email: account.email,
        name: account.name,
        role: account.role,
        initials: account.initials
      }));
    } catch (storageError) {
    }

    window.location.href = "index.html";
  });
})();