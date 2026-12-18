/* Front-end demonstration authentication. Production sites need server-side auth. */
(function () {
  const encoder = new TextEncoder();
  function bytesToHex(bytes) { return Array.from(new Uint8Array(bytes)).map(byte => byte.toString(16).padStart(2, "0")).join(""); }
  function hexToBytes(hex) { return new Uint8Array((hex.match(/.{1,2}/g) || []).map(pair => parseInt(pair, 16))); }
  async function derivePassword(password, saltHex) {
    if (!window.crypto || !window.crypto.subtle) throw new Error("Secure browser cryptography is unavailable. Open this project through a local preview or HTTPS.");
    const keyMaterial = await window.crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await window.crypto.subtle.deriveBits({ name: "PBKDF2", salt: hexToBytes(saltHex), iterations: 120000, hash: "SHA-256" }, keyMaterial, 256);
    return bytesToHex(bits);
  }
  function users() { try { return JSON.parse(localStorage.getItem("openshelf-users") || "[]"); } catch (_) { return []; } }
  function setMessage(node, message, type) { node.textContent = message; node.className = "form-message " + (type || ""); }

  const signup = document.querySelector("#signup-form");
  if (signup) signup.addEventListener("submit", async function (event) {
    event.preventDefault();
    const message = document.querySelector("#form-message");
    const name = signup.elements.name.value.trim();
    const email = signup.elements.email.value.trim().toLowerCase();
    const password = signup.elements.password.value;
    const confirm = signup.elements.confirmPassword.value;
    if (name.length < 2) return setMessage(message, "Please enter your name.", "error");
    if (password.length < 8) return setMessage(message, "Use a password with at least 8 characters.", "error");
    if (password !== confirm) return setMessage(message, "Your passwords do not match.", "error");
    if (users().some(user => user.email === email)) return setMessage(message, "An account with this email already exists. Please log in.", "error");
    const submit = signup.querySelector("button[type='submit']");
    submit.disabled = true;
    setMessage(message, "Creating your demo account…", "");
    try {
      const salt = bytesToHex(window.crypto.getRandomValues(new Uint8Array(16)));
      const hash = await derivePassword(password, salt);
      const updated = users();
      updated.push({ name, email, salt, passwordHash: hash, createdAt: new Date().toISOString() });
      localStorage.setItem("openshelf-users", JSON.stringify(updated));
      sessionStorage.setItem("openshelf-current-user", JSON.stringify({ name, email }));
      window.location.href = "account.html?welcome=1";
    } catch (error) {
      setMessage(message, error.message || "Something went wrong. Please try again.", "error");
      submit.disabled = false;
    }
  });

  const login = document.querySelector("#login-form");
  if (login) login.addEventListener("submit", async function (event) {
    event.preventDefault();
    const message = document.querySelector("#form-message");
    const email = login.elements.email.value.trim().toLowerCase();
    const password = login.elements.password.value;
    const user = users().find(item => item.email === email);
    if (!user) return setMessage(message, "No demo account was found for that email. Create an account first.", "error");
    const submit = login.querySelector("button[type='submit']");
    submit.disabled = true;
    setMessage(message, "Checking your details…", "");
    try {
      const hash = await derivePassword(password, user.salt);
      if (hash !== user.passwordHash) {
        setMessage(message, "That password doesn't match this demo account.", "error");
        submit.disabled = false;
        return;
      }
      sessionStorage.setItem("openshelf-current-user", JSON.stringify({ name: user.name, email: user.email }));
      window.location.href = "account.html";
    } catch (error) {
      setMessage(message, error.message || "Something went wrong. Please try again.", "error");
      submit.disabled = false;
    }
  });

  const account = document.querySelector("#account-content");
  if (account) {
    const user = window.OpenShelf.currentUser();
    if (!user) {
      document.querySelector(".account-welcome").hidden = true;
      document.querySelectorAll(".account-section .section-head, #saved-books").forEach(node => { node.hidden = true; });
      account.hidden = false;
      account.innerHTML = `<div class="empty-panel"><h2>Your library is waiting.</h2><p>Log in to see your saved books and reading list.</p><a class="button button-primary" href="login.html">Log in</a></div>`;
      return;
    }
    document.querySelector("#account-name").textContent = user.name;
    document.querySelector("#account-email").textContent = user.email;
    if (new URLSearchParams(window.location.search).get("welcome")) window.OpenShelf.toast("Welcome to OpenShelf, " + user.name.split(" ")[0] + "!");
    function renderSaved() {
      const list = window.OpenShelf.getReadingList(user.email);
      const saved = list.map(id => (window.LIBRARY_BOOKS || []).find(book => book.id === id)).filter(Boolean);
      const target = document.querySelector("#saved-books");
      target.innerHTML = saved.length ? saved.map(window.OpenShelf.bookCard).join("") : `<div class="empty-list"><span>▤</span><h3>Your reading list is empty</h3><p>Browse the catalogue and save books you would like to read.</p><a class="text-action" href="books.html">Explore the catalogue →</a></div>`;
      target.querySelectorAll(".save-book").forEach(button => {
        const id = button.dataset.bookId;
        button.textContent = "✓ Saved · Remove";
        button.addEventListener("click", () => {
          window.OpenShelf.saveReadingList(user.email, window.OpenShelf.getReadingList(user.email).filter(item => item !== id));
          renderSaved();
          window.OpenShelf.toast("Book removed from your list.");
        });
      });
    }
    renderSaved();
    document.querySelector("#logout-button").addEventListener("click", function () {
      sessionStorage.removeItem("openshelf-current-user");
      window.location.href = "index.html";
    });
  }
})();
