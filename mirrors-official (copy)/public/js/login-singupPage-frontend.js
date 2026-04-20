document.addEventListener("DOMContentLoaded", function () {
  // Form switching functionality
  const loginToggle = document.getElementById("login-toggle");
  const signupToggle = document.getElementById("signup-toggle");

  // Add smooth transition between forms
  const forms = document.querySelectorAll(".auth-form");

  // Handle form submissions
  // document
  //   .getElementById("login-form")
  //   .addEventListener("submit", function (e) {
  //     e.preventDefault();
  //     // Add your login logic here
  //     console.log("Login form submitted");
  //   });

  // document
  //   .getElementById("signup-form")
  //   .addEventListener("submit", function (e) {
  //     e.preventDefault();
  //     // Add your signup logic here
  //     console.log("Signup form submitted");
  //   });

  // Enhance accessibility
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });
  });
});


