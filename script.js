const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Ambil theme yang tersimpan
let currentTheme = localStorage.getItem("theme") || "dark";

// Terapkan theme
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    themeIcon.className = "fa-regular fa-moon";
  } else {
    themeIcon.className = "fa-regular fa-sun";
  }
}

// Theme awal
setTheme(currentTheme);

// Tombol pergantian theme
themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(currentTheme);
});

const navLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

function showPage(pageName) {
  // Sembunyikan semua halaman
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  // Tampilkan halaman yang dipilih
  const selectedPage = document.getElementById(pageName);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  // Update URL
  history.replaceState(null, "", "#" + pageName);

  // Kembali ke posisi atas
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Navigasi
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const pageName = link.dataset.page;
    showPage(pageName);
  });
});

// Buka halaman sesuai URL
const initialPage = location.hash.substring(1);

if (document.getElementById(initialPage)?.classList.contains("page")) {
  showPage(initialPage);
} else {
  showPage("home");
}

// Dukungan tombol Back dan Forward browser
window.addEventListener("popstate", () => {
  const pageName = location.hash.substring(1);
  showPage(pageName || "home");
});
