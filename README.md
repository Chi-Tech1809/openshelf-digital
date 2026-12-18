# OpenShelf Digital Library

A responsive, multi-page digital library starter project built with plain HTML, CSS and JavaScript. It is organised for easy editing in SPCK Editor or another code editor.

## Pages included

- `library.html` — homepage, featured books, category shortcuts and search
- `books.html` — searchable and filterable catalogue with sorting
- `categories.html` — category directory with book counts
- `book.html` — dynamic book details page (`?id=book-id`)
- `reader.html` — original sample preview with font-size and reading-theme controls
- `signup.html` and `login.html` — demo registration and login
- `account.html` — member page and saved reading list
- `about.html` — library information

## Run the project

1. Open the `openshelf-digital-library` folder in SPCK Editor.
2. Open `index.html` and use SPCK's preview / local server.
3. Create a demo account from **Join free**.
4. Browse books, open a title, read its sample and save it to your reading list.

Use a local preview or HTTPS for the browser cryptography used by the demo sign-up and login.

## Add a book

Open `assets/js/data.js` and add a new object to `window.LIBRARY_BOOKS`. Each book uses these fields:

- `id` — unique, lowercase identifier used in the book URL
- `title`, `author`, `category`, `year`, `pages`, `level`
- `color` — one of the cover colour classes already in `style.css`
- `description` — the book summary
- `excerpt` — a short original sample for the reader page

If you add a new category, also add it to `window.LIBRARY_CATEGORIES` in the same file and add an option to the category filter in `books.html`.

## How the code is organised

- `assets/css/style.css` — all site styling and responsive layout
- `assets/js/data.js` — sample books and categories
- `assets/js/app.js` — shared navigation, footer, search and helpers
- `assets/js/catalog.js` — catalogue cards, filters, sorting and category list
- `assets/js/book.js` — book details and save button
- `assets/js/reader.js` — sample reading controls
- `assets/js/auth.js` — browser-only demo accounts and member reading list

## Important before publishing

The sign-up/login system is a learning/demo feature. It stores account records and the reading list in the visitor's browser; it does not provide real server-side account security, account recovery, cross-device syncing or a protected online book store. For a real public library, connect a backend or trusted authentication service, use a database, validate access on the server and only publish books that you own, have permission to distribute, or that are in the public domain.

The included book records and short preview passages are example content created for this demo.
