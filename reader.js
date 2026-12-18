(function () {
  const params = new URLSearchParams(window.location.search);
  const book = (window.LIBRARY_BOOKS || []).find(item => item.id === params.get("id"));
  const panel = document.querySelector("#reader-content");
  if (!panel) return;
  if (!book) {
    panel.innerHTML = `<div class="empty-panel"><h2>Sample unavailable</h2><a class="button button-primary" href="books.html">Browse books</a></div>`;
    return;
  }
  document.title = `${book.title} — OpenShelf`;
  panel.innerHTML = `<div class="reader-topline"><a href="book.html?id=${encodeURIComponent(book.id)}">← Back to book details</a><span>Sample reading</span></div><article class="reading-page"><div class="eyebrow">${window.OpenShelf.escapeHTML(book.category)}</div><h1>${window.OpenShelf.escapeHTML(book.title)}</h1><p class="reader-byline">${window.OpenShelf.escapeHTML(book.author)}</p><div class="reader-rule"></div><h2>Preview</h2><p class="reader-text">${window.OpenShelf.escapeHTML(book.excerpt)}</p><p class="reader-text">This is a short preview created for the OpenShelf demonstration. A full digital library can connect this reading page to licensed ebooks, public-domain texts or files that the library has permission to share.</p><div class="reader-endnote">End of available preview</div></article>`;
  const readingPage = panel.querySelector(".reading-page");
  document.querySelectorAll("[data-font-size]").forEach(button => button.addEventListener("click", () => {
    readingPage.style.setProperty("--reader-size", button.dataset.fontSize === "large" ? "1.25rem" : "1.05rem");
    document.querySelectorAll("[data-font-size]").forEach(item => item.classList.toggle("selected", item === button));
  }));
  document.querySelector("#reader-theme").addEventListener("click", function () {
    readingPage.classList.toggle("reader-dark");
    this.textContent = readingPage.classList.contains("reader-dark") ? "Light page" : "Dark page";
  });
})();
