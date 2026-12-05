let languageTransitionTimer;

export function applyLanguage(language) {
  localStorage.setItem("dafa_portfolio_lang", language);
  document.documentElement.setAttribute("lang", language);

  const appRoot = document.getElementById("root");
  if (!appRoot || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    window.dispatchEvent(new Event("languagechange"));
    return;
  }

  window.clearTimeout(languageTransitionTimer);
  appRoot.classList.remove("language-change-active");
  // Restart the same page-wide transition when the user changes language again quickly.
  void appRoot.offsetWidth;
  appRoot.classList.add("language-change-active");
  languageTransitionTimer = window.setTimeout(() => {
    appRoot.classList.remove("language-change-active");
  }, 240);
  window.dispatchEvent(new Event("languagechange"));
}
