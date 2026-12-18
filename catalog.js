(function () {
  const books = window.LIBRARY_BOOKS || [];
  const escapeHTML = window.OpenShelf.escapeHTML;
  const cover = (book, compact) => `<div class="book-cover cover-${book.color} ${compact ? "cover-compact" : ""}"><span class="cover-kicker">OPENSHELF COLLECTION</span><span class="cover-title">${escapeHTML(book.title)}</span><span class="cover-author">${escapeHTML(book.author)}</span><span class="cover-symbol">✦</span></div>`;
  window.OpenShelf.bookCard = function (book) {
    return `<article class="book-card">
      <a class="book-cover-link" href="book.html?id=${encodeURIComponent(book.id)}" aria-label="View ${escapeHTML(book.title)}">${cover(book, false)}</a>
      <div class="book-card-body"><span class="eyebrow">${escapeHTML(book.category)}</span><h3><a href="book.html?id=${encodeURIComponent(book.id)}">${escapeHTML(book.title)}</a></h3><p class="book-author">by ${escapeHTML(book.author)}</p><div class="book-meta"><span>${book.pages} pages</span><span>${book.year}</span></div>
      <button class="text-action save-book" data-book-id="${book.id}" type="button">＋ Add to reading list</button></div>
    </article>`;
  };
  window.OpenShelf.coverHTML = cover;

  function addSaveHandlers(root) {
    root.querySelectorAll(".save-book").forEach(button => button.addEventListener("click", function () {
      const user = window.OpenShelf.currentUser();
      if (!user) {
        window.OpenShelf.toast("Please log in to save books to your reading list.");
        setTimeout(() => { window.location.href = "login.html"; }, 750);
        return;
      }
      const list = window.OpenShelf.getReadingList(user.email);
      const id = button.dataset.bookId;
      if (list.includes(id)) {
        window.OpenShelf.toast("This book is already in your reading list.");
      } else {
        list.push(id);
        window.OpenShelf.saveReadingList(user.email, list);
        button.textContent = "✓ Saved to your list";
        window.OpenShelf.toast("Book saved to your reading list.");
      }
    }));
  }

  const grid = document.querySelector("#book-grid");
  if (grid) {
    const search = document.querySelector("#catalog-search");
    const category = document.querySelector("#category-filter");
    const sort = document.querySelector("#sort-books");
    const count = document.querySelector("#results-count");
    const empty = document.querySelector("#empty-state");
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) search.value = params.get("q");
    if (params.get("category")) category.value = params.get("category");
    function render() {
      const query = search.value.trim().toLowerCase();
      let result = books.filter(book => {
        const matchesText = [book.title, book.author, book.category, book.description].join(" ").toLowerCase().includes(query);
        return matchesText && (!category.value || book.category === category.value);
      });
      if (sort.value === "title") result.sort((a, b) => a.title.localeCompare(b.title));
      else if (sort.value === "oldest") result.sort((a, b) => a.year - b.year);
      else result.sort((a, b) => b.year - a.year);
      grid.innerHTML = result.map(window.OpenShelf.bookCard).join("");
      count.textContent = `${result.length} ${result.length === 1 ? "book" : "books"} found`;
      empty.hidden = result.length > 0;
      addSaveHandlers(grid);
    }
    search.addEventListener("input", render);
    category.addEventListener("change", render);
    sort.addEventListener("change", render);
    render();
  }

  const categoryGrid = document.querySelector("#category-grid");
  if (categoryGrid) {
    categoryGrid.innerHTML = (window.LIBRARY_CATEGORIES || []).map(cat => {
      const amount = books.filter(book => book.category === cat.name).length;
      return `<a class="category-card" href="books.html?category=${encodeURIComponent(cat.name)}"><span class="category-icon">${cat.icon}</span><span class="category-card-copy"><strong>${escapeHTML(cat.name)}</strong><small>${escapeHTML(cat.description)}</small><em>${amount} ${amount === 1 ? "book" : "books"}</em></span><span class="category-arrow">↗</span></a>`;
    }).join("");
  }

  document.querySelectorAll("[data-featured-books]").forEach(function (node) {
    const limit = Number(node.dataset.featuredBooks) || 4;
    const featured = books.slice().sort((a, b) => b.year - a.year).slice(0, limit);
    node.innerHTML = featured.map(window.OpenShelf.bookCard).join("");
    addSaveHandlers(node);
  });
})();
