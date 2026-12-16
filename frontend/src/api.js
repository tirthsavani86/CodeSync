
const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchSampleUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    return response.json();
}

export async function createRoom(roomData) {
    const response = await fetch(`${API_BASE_URL}/rooms`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(roomData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to create room");
    }

    return data;
}


export async function getRooms() {
    const response = await fetch(`${API_BASE_URL}/rooms`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch rooms");
    }

    return data;
}
