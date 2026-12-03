// =========================
// Create Room
// =========================


// Get elements from the HTML

const createRoomBtn = document.getElementById("create-room-btn");

const createRoomModal = document.getElementById("create-room-modal");

const closeModalBtn = document.getElementById("close-modal-btn");

const cancelModalBtn = document.getElementById("cancel-modal-btn");

const createRoomForm = document.getElementById("create-room-form");

const roomNameInput = document.getElementById("room-name");

const roomLanguageInput = document.getElementById("room-language");

const roomGrid = document.getElementById("room-grid");


// =========================
// Load Rooms from localStorage
// =========================

// Try to get previously saved rooms

const savedRooms = localStorage.getItem("codesyncRooms");


// Convert the saved JSON string back into an array

const rooms = savedRooms ? JSON.parse(savedRooms) : [];


// Display saved rooms when the page loads

rooms.forEach(function (room) {

  const roomCard = createRoomCard(room);

  roomGrid.appendChild(roomCard);

});


// =========================
// Open Modal
// =========================

createRoomBtn.addEventListener("click", function () {

  createRoomModal.style.display = "flex";

  createRoomModal.setAttribute("aria-hidden", "false");

  roomNameInput.focus();

});


// =========================
// Close Modal
// =========================

function closeModal() {

  createRoomModal.style.display = "none";

  createRoomModal.setAttribute("aria-hidden", "true");

  createRoomForm.reset();


  // Return focus to Create Room button

  createRoomBtn.focus();

}


// =========================
// Close Modal Buttons
// =========================

// Close using X button

closeModalBtn.addEventListener("click", closeModal);


// Close using Cancel button

cancelModalBtn.addEventListener("click", closeModal);


// =========================
// Close Modal with Escape
// =========================

document.addEventListener("keydown", function (event) {

  if (
    event.key === "Escape" &&
    createRoomModal.style.display === "flex"
  ) {

    closeModal();

  }

});


// =========================
// Close Modal with Outside Click
// =========================

createRoomModal.addEventListener("click", function (event) {

  // If the user clicked the modal background itself
  // instead of the modal content, close it.

  if (event.target === createRoomModal) {

    closeModal();

  }

});


// =========================
// Generate Temporary Room ID
// =========================

function generateRoomId(language) {

  const languageCodes = {
    JavaScript: "JS",
    Python: "PY",
    HTML: "HT",
    CSS: "CS",
    Java: "JV",
    "C++": "CP"
  };

  const prefix = languageCodes[language] || "RM";

  const randomPart = Math.random()
    .toString(36)
    .substring(2, 6)
    .toUpperCase();

  return prefix + randomPart;

}


// =========================
// Create Room Card
// =========================

function createRoomCard(room) {

  const article = document.createElement("article");

  article.classList.add("card", "room-card");


  const title = document.createElement("h3");

  title.textContent = room.name;


  const language = document.createElement("p");

  language.classList.add("room-lang");

  language.textContent = room.language;


  const roomId = document.createElement("p");

  roomId.classList.add("room-id");

  roomId.textContent = "Room ID: " + room.id;


  const openButton = document.createElement("a");

  openButton.classList.add("btn", "btn-primary");

  openButton.href = "#";

  openButton.textContent = "Open Room →";


  article.appendChild(title);

  article.appendChild(language);

  article.appendChild(roomId);

  article.appendChild(openButton);


  return article;

}


// =========================
// Save Rooms to localStorage
// =========================

function saveRooms() {

  localStorage.setItem(
    "codesyncRooms",
    JSON.stringify(rooms)
  );

}


// =========================
// Submit Create Room Form
// =========================

createRoomForm.addEventListener("submit", function (event) {

  // Prevent the page from refreshing

  event.preventDefault();


  // Read values from the form

  const roomName = roomNameInput.value.trim();

  const roomLanguage = roomLanguageInput.value;


  // Validate room name

  if (roomName === "") {

    alert("Please enter a room name.");

    return;

  }


  // Validate programming language

  if (roomLanguage === "") {

    alert("Please select a programming language.");

    return;

  }


  // Create a room object

  const room = {

    name: roomName,

    language: roomLanguage,

    id: generateRoomId(roomLanguage)

  };


  // Add room to the rooms array

  rooms.push(room);


  // Save rooms to localStorage

  saveRooms();


  // Create the room card

  const roomCard = createRoomCard(room);


  // Add the new card to the dashboard

  roomGrid.appendChild(roomCard);


  // Close the modal

  closeModal();

});