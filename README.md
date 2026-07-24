# 📚 Vue Book Management Admin

A responsive Book Management Admin Dashboard built with **Vue.js** and integrated with a **Laravel REST API**. This application allows administrators to perform complete CRUD (Create, Read, Update, Delete) operations on books.

---

## ✨ Features

- 📖 View all books
- ➕ Add a new book
- ✏️ Edit existing book details
- ❌ Delete books
- 🔄 Laravel REST API Integration
- 📦 Pinia State Management
- 🧭 Vue Router Navigation
- 📱 Responsive Dashboard
- ✅ Form Validation
- 📌 Sticky Navigation Bar
- 🎨 Bootstrap 5 UI

---

## 🛠 Technologies Used

### Frontend
- Vue.js 3
- Pinia
- Vue Router
- Axios
- Bootstrap 5

### Backend
- Laravel 12
- MySQL
- REST API

---

## 📂 Project Structure

```text
src/
│
├── assets/
├── components/
│   └── NavBar.vue
│
├── router/
│   └── index.js
│
├── services/
│   └── api.js
│
├── store/
│   └── bookStore.js
│
├── views/
│   ├── Dashboard.vue
│   ├── AddBook.vue
│   └── EditBook.vue
│
├── App.vue
└── main.js
```

---

## 🚀 CRUD Operations

| Operation | Method | Endpoint |
|-----------|--------|----------|
| Get All Books | GET | `/api/books` |
| Get Single Book | GET | `/api/books/{id}` |
| Add Book | POST | `/api/books` |
| Update Book | PUT | `/api/books/{id}` |
| Delete Book | DELETE | `/api/books/{id}` |

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/tamjeela-dev/book-management-admin.git
```

Go to project directory

```bash
cd book-management-admin
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

---

## 📸 Screenshots

### Dashboard

_Add dashboard screenshot here_

### Add Book

_Add Add Book screenshot here_

### Edit Book

_Add Edit Book screenshot here_

---

## 🎯 Future Improvements

- Image Upload
- Search Books
- Pagination
- Authentication
- Dashboard Statistics
- Toast Notifications

---

## 👩‍💻 Author

**Tamjeela Shabeer**

GitHub:
https://github.com/tamjeela-dev

---

## ⭐ If you like this project

Give it a ⭐ on GitHub.
