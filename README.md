# 📝 IndexedDB Note Taker (Demo Project)

A simple **vanilla JavaScript** note-taking web app that stores, edits, and deletes notes locally using **IndexedDB**.  
Styled with **Tailwind CSS**, this app runs entirely in the browser — no backend required.

---

## 🚀 Features

- ✅ Add, edit, and delete notes  
- 💾 Data stored persistently in **IndexedDB**  
- 🧹 Clear all data with one click  
- ⚡ Instant UI updates  
- 🎨 Clean Tailwind UI

---

## 🧠 How It Works

- **IndexedDB** is used to create a local database named `MyIndexedDB` with a store called `Tasks`.
- Each note/task is stored as an object:
  ```js
  { id: number, task_name: string }
  ```

---

## How to run
1. Clone this repository with `git clone https://github.com/khianvictorycalderon/IndexedDB-Note-Taker.git`
2. Open `index.html` in your browser, that it!.