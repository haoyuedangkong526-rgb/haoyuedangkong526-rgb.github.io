(() => {
  // A downloaded build can also be opened directly from the filesystem.
  if (location.protocol === "file:") {
    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.href);
      if (url.protocol === "file:" && url.pathname.endsWith("/")) {
        url.pathname += "index.html";
        link.href = url.href;
      }
    }
  }
  const button = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  if (button && navigation) {
    document.documentElement.classList.add("js");
    const close = () => button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        close();
        button.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!button.contains(event.target) && !navigation.contains(event.target)) close();
    });
    navigation.addEventListener("click", close);
    window.addEventListener("pageshow", close);
    window.matchMedia("(min-width: 48.01rem)").addEventListener("change", close);
  }
  const printButton = document.querySelector(".print-button");
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", () => window.print());
  }
})();
