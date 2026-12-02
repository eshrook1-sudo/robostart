const menuBtn = document.getElementById("menuBtn"),
  nav = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );
document.getElementById("registrationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!e.target.reportValidity()) return;
  alert(
    "Thanks for your interest! This demo form is front-end only. Connect it to a backend or form service to receive submissions.",
  );
  e.target.reset();
});
