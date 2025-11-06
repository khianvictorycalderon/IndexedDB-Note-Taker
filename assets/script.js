// IndexedDB Helphers
let db;
const dbName = "MyIndexedDB";
const storeName = "Tasks";

// Tries to connect to database
const request = indexedDB.open(dbName, 1);

// This functions fires if database schema has been updated
request.onupgradeneeded = (event) => {
  db = event.target.result;
  db.createObjectStore(storeName, { keyPath: "id" });
};

// UI
function onLoad() {
  const input = document.getElementById("note-input");
  const output = document.getElementById("table-output");
}

window.onload = onLoad;