// 1. Mobile menu toggle
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");     // class lagao/hatao
  btn.setAttribute("aria-expanded", open);        // screen reader ko batao
});

// 2. Form validation
const form = document.getElementById("form");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;     // simple email pattern

form.addEventListener("submit", e => {
  e.preventDefault();                              // page reload roko
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("msg").value.trim();

  const emailErr = emailRe.test(email) ? "" : "Enter a valid email";
  const msgErr = msg.length >= 10 ? "" : "Message must be at least 10 characters";

  document.getElementById("emailErr").textContent = emailErr;
  document.getElementById("msgErr").textContent = msgErr;

  const ok = !emailErr && !msgErr;
  document.getElementById("ok").textContent = ok ? "Thanks! We will contact you." : "";
  if (ok) form.reset();
});
