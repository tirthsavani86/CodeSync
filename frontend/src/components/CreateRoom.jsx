import { useState } from "react";
import { createRoom } from "../api";

function CreateRoom({ onRoomCreated }) {
    const [name, setName] = useState("");
    const [language, setLanguage] = useState("JavaScript");

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            const newRoom = await createRoom({
                name: name.trim(),
                language
            });

            if (onRoomCreated) {
                onRoomCreated(newRoom);
            }

            setSuccess("Room created successfully!");
            setName("");
            setLanguage("JavaScript");
        }
        catch (err) {
            setError(err.message || "Unable to create room.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-room">
            <h2>Create a Room</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="roomName">Room Name</label>
                    <input
                        id="roomName"
                        type="text"
                        placeholder="Enter room name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="language">
                        Programming Language
                    </label>

                    <select
                        id="language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                    >
                        <option value="JavaScript">JavaScript</option>
                        <option value="Java">Java</option>
                        <option value="Python">Python</option>
                        <option value="C++">C++</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Room"}
                </button>
            </form>

            {success && (
                <p className="success-message" role="status">
                    {success}
                </p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

export default CreateRoom;
