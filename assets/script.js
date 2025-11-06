// Universal variables
const input = document.getElementById("note-input");
const output = document.getElementById("table-output");

//-----------------------------------------------------------------------------------------------\

// IndexedDB Helphers
let db;
const dbName = "MyIndexedDB";
const storeName = "Tasks";
const write = "readwrite";
const read = "readonly";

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
  renderTasks();
};

request.onerror = (event) => {
  alert(`IndexedDB Error: ${event.target.errorCode}`);
};

//-----------------------------------------------------------------------------------------------

// IndexedDB CRUD Operations
async function addTask() {

  if (input.value.trim() == "") {
    alert("Please enter an input");
    return;
  }

  try {
    const tx = db.transaction(storeName, write);
    const store = tx.objectStore(storeName);
    const request = store.add({ task_name: input.value.trim() });

    request.onsuccess = () => {
      input.value = ""; // Clear input after success
      renderTasks(); // Re render the tasks
    };

    request.onerror = (event) => {
      alert(`Failed to add task: ${event.target.error}`);
    }

  } catch (e) {
    alert(`Transaction error: ${e}`);
  }
}

async function renderTasks() {

  try {
    const tx = db.transaction(storeName, read);
    const store = tx.objectStore(storeName);
    const req = store.getAll();

    req.onsuccess = (event) => {
      let data = event.target.result;
      output.innerHTML = `
        <tr>
          <th>Task ID</th>
          <th>Task Name</th>
          <th>Action</th>
        </tr>
        ${data.map(item => (`
          <tr>
            <td>${item.id}</td>
            <td>${item.task_name}</td>
            <td>${actionButtons(item.id)}</td>
          </tr>
        `)).join("")}
      `;
    }

    req.onerror = (event) => {
      alert(`Unable to fetch tasks: ${event.target.error}`);
    }

  } catch (e) {
    alert(`Transaction error: ${e}`);
  }

}

async function clearDatabase() {
  
  if(confirm("Are you sure you want to erase everything?")) {

    try {
      if(db) db.close(); // Close connections first
      const req = indexedDB.deleteDatabase(dbName);

      req.onsuccess = () => {
        alert("Successfully cleared database!");
        window.location.reload(); // Simplest way of reflecting everything
      };

      req.onerror = (event) => {
        alert(`Error clearing database: ${event.target.error}`);
      }

      req.onblocked = () => {
        alert("Database deletion blocked. Close all other tabs using this site and try again.");
      }

    } catch (e) {
      alert(`Transaction error: ${e}`);
    }

  }

}

async function deleteTask(taskId) {

  try {
    const tx = db.transaction(storeName, write);
    const store = tx.objectStore(storeName);
    const req = store.delete(taskId);

    req.onsuccess = () => {
      console.log("Successfully deleted a task!");
      renderTasks();
    };

    req.onblocked = () => {
      alert(`Unable to delete task, please close other tabs using this site.`);
    }

    req.onerror = (event) => {
      alert(`Failed to delete task: ${event.target.error}`);
    }

  } catch (e) {
    alert(`Transaction error: ${e}`);
  }

}

//-----------------------------------------------------------------------------------------------

// UI
const actionButtons = (id) => (`
  <button
    class="bg-blue-600 py-2 px-4 mx-2 rounded-lg cursor-pointer"
  >Edit</button>
  <button
    onclick="deleteTask(${id})"
    class="bg-red-600 py-2 px-4 mx-2 rounded-lg cursor-pointer"
  >Delete</button>
`);