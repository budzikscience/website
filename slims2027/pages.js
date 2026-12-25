// Shared by all SLiMS 2027 pages: menu button and registration link
{
// links to sections of the earlier one-page version
const moved = {"#programme":"programme.html","#take-part":"register.html","#register":"register.html","#practical":"practical.html","#organisers":"organisers.html"};
if (document.querySelector(".hero") && moved[location.hash]) location.replace(moved[location.hash]);
if (typeof REGISTRATION_LINK === "string" && REGISTRATION_LINK.startsWith("http")) {
  document.querySelectorAll("[data-register]").forEach(a => a.href = REGISTRATION_LINK);
  document.querySelectorAll("[data-opens]").forEach(p => p.hidden = true);
  document.querySelectorAll("[data-open-only]").forEach(p => p.hidden = false);
}
const b = document.getElementById("menu-btn"), m = document.getElementById("menu");
b.addEventListener("click", () => b.setAttribute("aria-expanded", m.classList.toggle("open")));
}
