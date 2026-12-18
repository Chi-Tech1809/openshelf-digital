(function () {
  const params = new URLSearchParams(window.location.search);
  const book = (window.LIBRARY_BOOKS || []).find(item => item.id === params.get("id"));
  const content = document.querySelector("#book-detail");
  if (!content) return;
  if (!book) {
    content.innerHTML = `<div class="empty-panel"><h2>We couldn't find that book.</h2><p>Return to the catalogue to explore the collection.</p><a class="button button-primary" href="books.html">Browse books</a></div>`;
    return;
  }
  content.innerHTML = `<div class="detail-cover">${window.OpenShelf.coverHTML(book, false)}</div>
    <div class="detail-copy"><div class="eyebrow">${window.OpenShelf.escapeHTML(book.category)} · ${book.year}</div><h1>${window.OpenShelf.escapeHTML(book.title)}</h1><p class="detail-author">By ${window.OpenShelf.escapeHTML(book.author)}</p><p class="detail-description">${window.OpenShelf.escapeHTML(book.description)}</p>
    <div class="detail-facts"><div><strong>${book.pages}</strong><span>Pages</span></div><div><strong>${window.OpenShelf.escapeHTML(book.level)}</strong><span>Reading level</span></div><div><strong>${book.year}</strong><span>Published</span></div></div>
    <div class="detail-actions"><a class="button button-primary" href="reader.html?id=${encodeURIComponent(book.id)}">Read sample <span>→</span></a><button class="button button-outline" id="save-detail-book" type="button">＋ Add to reading list</button></div><p class="small-note">This catalogue entry includes an original preview sample for demonstration.</p></div>`;
  document.querySelector("#save-detail-book").addEventListener("click", function () {
    const user = window.OpenShelf.currentUser();
    if (!user) {
      window.OpenShelf.toast("Log in to save this book.");
      setTimeout(() => { window.location.href = "login.html"; }, 750);
      return;
    }
    const list = window.OpenShelf.getReadingList(user.email);
    if (list.includes(book.id)) window.OpenShelf.toast("This book is already in your reading list.");
    else {
      list.push(book.id);
      window.OpenShelf.saveReadingList(user.email, list);
      this.textContent = "✓ Saved to your list";
      window.OpenShelf.toast("Book saved to your reading list.");
    }
  });
})();
