// ---------------- HTML Elements ----------------
var HTML = {
  siteNameInput: document.getElementById("siteName"),
  siteUrlInput: document.getElementById("siteUrl"),
  addBtn: document.getElementById("addBtn"),
  tbody: document.getElementById("tbody"),
  searchInput: document.getElementById("search"),
  updateBtn: document.getElementById("updateBtn"),
};

// ---------------- Data ----------------
var bookmarks = localStorage.getItem("bookmarks")
  ? JSON.parse(localStorage.getItem("bookmarks"))
  : [];

var editingIndex = null;

// ---------------- Helpers ----------------
function saveAndDisplay() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  renderTable();
}

function validatedInputs(element) {
  var regex = {
    siteName: /^.{3,}$/, // 3 chars or more
    siteUrl: /^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/, // starts with http/https
  };

  var regexMsgs = {
    siteName: "Name must be at least 3 characters.",
    siteUrl: "URL must start with http:// or https://",
  };

  var inputAlert = document.getElementById(element.id + "Alert");

  var value = element.value.trim();
  var ok = regex[element.id] ? regex[element.id].test(value) : true;

  element.classList.toggle("is-valid", ok);
  element.classList.toggle("is-invalid", !ok);

  if (inputAlert) {
    if (ok) {
      inputAlert.classList.add("d-none");
      inputAlert.textContent = "";
    } else {
      inputAlert.classList.remove("d-none");
      inputAlert.textContent = regexMsgs[element.id] || "Invalid input";
    }
  }

  return ok;
}

[HTML.siteNameInput, HTML.siteUrlInput].forEach((input) => {
  input.addEventListener("input", function () {
    validatedInputs(this);
  });
});

function clearForm() {
  HTML.siteNameInput.value = "";
  HTML.siteUrlInput.value = "";
  HTML.siteNameInput.classList.remove("is-valid", "is-invalid");
  HTML.siteUrlInput.classList.remove("is-valid", "is-invalid");

  var a1 = document.getElementById("siteNameAlert");
  var a2 = document.getElementById("siteUrlAlert");
  if (a1) { a1.classList.add("d-none"); a1.textContent = ""; }
  if (a2) { a2.classList.add("d-none"); a2.textContent = ""; }
}

// ---------------- CRUD ----------------
function createBookmark() {
  let name = HTML.siteNameInput.value.trim();
  let url = HTML.siteUrlInput.value.trim();

  let nameValid = validatedInputs(HTML.siteNameInput);
  let urlValid = validatedInputs(HTML.siteUrlInput);

  if (nameValid && urlValid) {
    bookmarks.push({ name, url });
    saveAndDisplay();
    clearForm();
  } else {
    alert("⚠️ Fix errors before submitting");
  }
}

function renderTable(list = bookmarks) {
  var box = "";

  if (list.length) {
    for (var i = 0; i < list.length; i++) {
      box += `
      <div class="row py-2">
        <div class="col-1">${i + 1}</div>
        <div class="col-4">${list[i].name}</div>
        <div class="col-3">
          <a href="${list[i].url}" target="_blank" class="visites btn  py-2 px-3 btn-sm">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </div>
        <div class="col-4">
          <button onclick="editBookmark(${i})" class="btn btn-warning btn-sm py-1 px-2">
            <i class="fa-solid fa-pen-to-square"></i> Edit
          </button>
          <button onclick="deleteBookmark(${i})" class="btn btn-danger btn-sm py-1 px-2">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </div>
      </div>`;
    }
  } else {
    box = `
      <div class="row py-2 fw-bold text-danger">
        <div class="col">No Bookmarks To Show</div>
      </div>`;
  }

  HTML.tbody.innerHTML = box;
}


function editBookmark(index) {
  HTML.siteNameInput.value = bookmarks[index].name;
  HTML.siteUrlInput.value = bookmarks[index].url;

  editingIndex = index;

  HTML.addBtn.classList.add("d-none");
  HTML.updateBtn.classList.remove("d-none");
  HTML.updateBtn.setAttribute("data-index", index);
}

function updateBookmark() {
  var index = parseInt(HTML.updateBtn.getAttribute("data-index"), 10);

  let name = HTML.siteNameInput.value.trim();
  let url = HTML.siteUrlInput.value.trim();

  let nameValid = validatedInputs(HTML.siteNameInput);
  let urlValid = validatedInputs(HTML.siteUrlInput);

  if (nameValid && urlValid) {
    bookmarks.splice(index, 1, { name, url });
    saveAndDisplay();
    clearForm();

    HTML.updateBtn.classList.add("d-none");
    HTML.addBtn.classList.remove("d-none");
  } else {
    alert("⚠️ Invalid inputs");
  }
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  saveAndDisplay();
}

// ---------------- Search ----------------
function searchBookmarks(e) {
  var term = e.target.value.toLowerCase();
  var filtered = bookmarks.filter((b) =>
    b.name.toLowerCase().includes(term)
  );
  renderTable(filtered);
}

// ---------------- Events ----------------
HTML.addBtn.addEventListener("click", createBookmark);
HTML.updateBtn.addEventListener("click", updateBookmark);
HTML.searchInput.addEventListener("input", searchBookmarks);

// ---------------- Initial Display ----------------
renderTable();
