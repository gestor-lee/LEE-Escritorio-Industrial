// ======================================
// LEE - ESCRITÓRIO INDUSTRIAL
// MENU, TEMA E NAVEGAÇÃO
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("navigation");

  // ======================================
  // TEMA CLARO E ESCURO
  // ======================================

  const savedTheme = localStorage.getItem("lee-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }

  function updateThemeButton() {
    if (!themeToggle) return;

    const darkMode = document.body.classList.contains("dark-theme");

    themeToggle.textContent = darkMode ? "☀️" : "🌙";

    themeToggle.setAttribute(
      "aria-label",
      darkMode ? "Ativar tema claro" : "Ativar tema escuro",
    );
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");

      const darkMode = document.body.classList.contains("dark-theme");

      localStorage.setItem("lee-theme", darkMode ? "dark" : "light");

      updateThemeButton();
    });
  }

  updateThemeButton();

  // ======================================
  // IDENTIFICAR PÁGINA ATUAL NO MENU
  // ======================================

  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

  const linksMenu = document.querySelectorAll("#navigation a, .nav a");

  linksMenu.forEach((link) => {
    const destino = link.getAttribute("href");

    if (destino === paginaAtual) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  // ======================================
  // MENU PARA CELULARES
  // ======================================

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("active");

      const menuOpen = navigation.classList.contains("active");

      menuToggle.textContent = menuOpen ? "✕" : "☰";

      menuToggle.setAttribute(
        "aria-label",
        menuOpen ? "Fechar menu" : "Abrir menu",
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }
});
