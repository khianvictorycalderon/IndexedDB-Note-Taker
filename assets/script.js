// IndexedDB Helphers
let db;
const dbName = "MyIndexedDB";
const storeName = "Tasks";

// Tries to connect to database
const request = indexedDB.open(dbName, 1);

// This functions fires if database schema has been updated
request.onupgradeneeded = (event) => {
  db = event.target.result;
  
  // We want to check if store name already exists
  if(!db.objectStoreNames.contains(storeName)) {
    db.createObjectStore(storeName, { 
      keyPath: "id",
      autoIncrement: true
    });
  }

};

// This function fires if database connection is successful
request.onsuccess = (event) => {
  db = event.target.result;
  console.log(`Database ${dbName} ready!`);
};

request.onerror = (event) => {
  alert(`IndexedDB Error: ${event.target.errorCode}`);
};

// UI
function onLoad() {
  const input = document.getElementById("note-input");
  const output = document.getElementById("table-output");
}

window.onload = onLoad;