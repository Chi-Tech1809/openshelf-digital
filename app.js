/* Shared navigation, footer, search and small UI helpers. */
(function () {
  const page = document.body.dataset.page || "";
  const navItems = [
    ["Home", "index.html", "home"],
    ["Explore books", "books.html", "books"],
    ["Categories", "categories.html", "categories"],
    ["About", "about.html", "about"]
  ];

  function currentUser() {
    try { return JSON.parse(sessionStorage.getItem("openshelf-current-user") || "null"); }
    catch (_) { return null; }
  }
  window.OpenShelf = window.OpenShelf || {};
  window.OpenShelf.currentUser = currentUser;
  window.OpenShelf.escapeHTML = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  };
  window.OpenShelf.readingListKey = function (email) { return "openshelf-reading-list-" + String(email || "guest").toLowerCase(); };
  window.OpenShelf.getReadingList = function (email) {
    try { return JSON.parse(localStorage.getItem(window.OpenShelf.readingListKey(email)) || "[]"); }
    catch (_) { return []; }
  };
  window.OpenShelf.saveReadingList = function (email, list) {
    localStorage.setItem(window.OpenShelf.readingListKey(email), JSON.stringify(list));
  };
  window.OpenShelf.toast = function (message) {
    let node = document.querySelector(".toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "toast";
      node.setAttribute("role", "status");
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(window.__openShelfToastTimer);
    window.__openShelfToastTimer = setTimeout(() => node.classList.remove("show"), 2600);
  };

  const header = document.querySelector("[data-site-header]");
  if (header) {
    const user = currentUser();
    const accountLink = user
      ? `<a class="nav-account" href="account.html">Hi, ${window.OpenShelf.escapeHTML(user.name.split(" ")[0])}</a>`
      : `<a class="nav-account" href="login.html">Log in</a>`;
    header.innerHTML = `
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="OpenShelf home"><span class="brand-mark">O</span><span>Open<span class="brand-light">Shelf</span><small> DIGITAL LIBRARY</small></span></a>
        <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav class="main-nav" aria-label="Main navigation">
          ${navItems.map(([label, href, key]) => `<a class="${page === key ? "active" : ""}" href="${href}">${label}</a>`).join("")}
          ${accountLink}
          <a class="nav-cta" href="${user ? "account.html" : "signup.html"}">${user ? "My library" : "Join free"}</a>
        </nav>
      </div>`;
    const toggle = header.querySelector(".menu-toggle");
    toggle.addEventListener("click", function () {
      const open = header.querySelector(".main-nav").classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `<div class="container footer-grid">
      <div><a class="brand footer-brand" href="index.html"><span class="brand-mark">O</span><span>Open<span class="brand-light">Shelf</span><small> DIGITAL LIBRARY</small></span></a><p>A welcoming place to discover ideas, explore new subjects and make reading part of everyday life.</p></div>
      <div><h3>Explore</h3><a href="books.html">All books</a><a href="categories.html">Categories</a><a href="about.html">About OpenShelf</a></div>
      <div><h3>Your account</h3><a href="login.html">Log in</a><a href="signup.html">Create an account</a><a href="account.html">Reading list</a></div>
      <div><h3>Library hours</h3><p class="footer-note">Open online, every day.<br>Learn at your own pace.</p><a href="mailto:hello@openshelf.example">Contact the library</a></div>
    </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} OpenShelf Digital Library</span><span>Read. Discover. Grow.</span></div>`;
  }

  document.querySelectorAll("[data-search-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const input = form.querySelector("input[name='q']");
      const query = input ? input.value.trim() : "";
      window.location.href = "books.html" + (query ? "?q=" + encodeURIComponent(query) : "");
    });
  });
})();
