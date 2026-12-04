const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});


document.getElementById("year").textContent = new Date().getFullYear();

// Contact form
const form = document.getElementById("contactForm");
if (form) {
  const status = document.getElementById("status");
  const btn = form.querySelector("button");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    status.className = "";
    status.textContent = "Sending...";

    const data = Object.fromEntries(new FormData(form));

    try {
      // Change this URL after you deploy server.js online
      const res = await fetch("http://localhost:3000/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error();
      status.className = "ok";
      status.textContent = "Message sent. Thank you!";
      form.reset();
    } catch {
      status.className = "err";
      status.textContent = "Could not send. Is the server running?";
    } finally {
      btn.disabled = false;
    }
  });
}
