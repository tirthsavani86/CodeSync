import { loadRooms, saveRooms } from "./storage.js";
import { fetchSampleUsers } from "./api.js";


const createRoomBtn = document.getElementById("create-room-btn");
const createRoomModal = document.getElementById("create-room-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const createRoomForm = document.getElementById("create-room-form");

const roomNameInput = document.getElementById("room-name");
const roomLanguageInput = document.getElementById("room-language");

const roomGrid = document.getElementById("room-grid");

const roomSearchInput = document.getElementById("room-search");
const languageSearchInput = document.getElementById("language-search");

let rooms = [];

try {
 const rooms = loadRooms();
    
    if (!Array.isArray(rooms)) {
        rooms = [];
    }
} catch (error) {
    console.error("Unable to load saved rooms:", error);
    rooms = [];
}

rooms.forEach(function (room) {

  const roomCard = createRoomCard(room);
  roomGrid.appendChild(roomCard);
});

createRoomBtn.addEventListener("click", function () {

  createRoomModal.style.display = "flex";
  createRoomModal.setAttribute("aria-hidden", "false");

  roomNameInput.focus();
});

function closeModal() {

  createRoomModal.style.display = "none";
  createRoomModal.setAttribute("aria-hidden", "true");

  createRoomForm.reset();
  createRoomBtn.focus();
}

closeModalBtn.addEventListener("click", closeModal);
cancelModalBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", function (event) {

  if (
        
    event.key === "Escape" &&
    createRoomModal.style.display === "flex"
  ){

    closeModal();
  }
});

createRoomModal.addEventListener("click", function (event) {

  if (event.target === createRoomModal) {

    closeModal();
  }
});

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
  let roomId;

  do {
    
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

    roomId = prefix + randomPart;
  } while (rooms.some(room => room.id === roomId));

  return roomId;
}


function generateUniqueRoomId(language) {
    let roomId;

    do {
        roomId = generateRoomId(language);
    } while (rooms.some((room) => room.id === roomId));

    return roomId;
}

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
  roomId.textContent = `Room ID: ${room.id}`;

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

const noRoomsMessage = document.createElement("p");

noRoomsMessage.classList.add("no-rooms-message");
noRoomsMessage.textContent = "No rooms found. Try another search.";
noRoomsMessage.hidden = true;

roomGrid.insertAdjacentElement("afterend", noRoomsMessage);

function filterRooms() {

  const roomQuery = roomSearchInput.value.trim().toLowerCase();
  const languageQuery = languageSearchInput.value.trim().toLowerCase();

  const roomCards = Array.from(
    
    roomGrid.querySelectorAll(".room-card")
  );

  const matchingCards = roomCards.filter(function (card) {
    
    const roomName = card.querySelector("h3").textContent.toLowerCase();
    const roomLanguage = card.querySelector(".room-lang").textContent.toLowerCase();
    const matchesName = roomName.includes(roomQuery); 
    const matchesLanguage = roomLanguage.includes(languageQuery);

    return matchesName && matchesLanguage;

  });

  roomCards.forEach(function (card) {

    card.style.display = matchingCards.includes(card) ? "" : "none";
  });

  noRoomsMessage.hidden = matchingCards.length > 0;
}

roomSearchInput.addEventListener("input", filterRooms);
languageSearchInput.addEventListener("input", filterRooms);

createRoomForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const roomName = roomNameInput.value.trim();
  const roomLanguage = roomLanguageInput.value;

  if (roomName === "") {
    
    alert("Please enter a room name.");
    return;
  }

  if (roomLanguage === "") {

    alert("Please select a programming language.");

    return;
  }

  const room = {

    name: roomName,
    language: roomLanguage,
    id: generateRoomId(roomLanguage)
  };

  rooms.push(room);

  saveRooms();
  const roomCard = createRoomCard(room);
  roomGrid.appendChild(roomCard);
  filterRooms();
  closeModal();

  
const loadUsersBtn = document.getElementById("load-users-btn");
const usersContainer = document.getElementById("users-container");
const apiStatus = document.getElementById("api-status");

loadUsersBtn.addEventListener("click", async function () {

    apiStatus.textContent = "Loading developers...";
    usersContainer.replaceChildren();

    try {
        const users = await fetchSampleUsers();

        users.forEach(function (user) {

            const userCard = document.createElement("article");
            userCard.classList.add("card");

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = user.email;

            userCard.appendChild(name);
            userCard.appendChild(email);

            usersContainer.appendChild(userCard);
        });

        apiStatus.textContent = "Developers loaded successfully.";

    } catch (error) {
        console.error("API request failed:", error);
        apiStatus.textContent = "Could not load developers. Please try again.";
    }
});

});
