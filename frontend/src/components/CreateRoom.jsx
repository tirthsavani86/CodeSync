
import { useState } from "react";

function CreateRoom({ onCreateRoom }) {
    const [roomName, setRoomName] = useState("");
    const [programmingLanguage, setProgrammingLanguage] = useState("");

    function Submitted(event) {
        event.preventDefault();

        if (!roomName.trim() || !programmingLanguage.trim()) {
            alert("Please enter all room details.");
            return;
        }

        onCreateRoom({
            roomName: roomName.trim(),
            programmingLanguage: programmingLanguage.trim()
        });

        setRoomName("");
        setProgrammingLanguage("");
    }

    return (
        <form className="create-room-form" onSubmit={Submitted}>

            <div className="form-field">
                <label htmlFor="room-name">Room Name</label>
                <input
                    id="room-name"
                    type="text"
                    value={roomName}
                    onChange={(event) => setRoomName(event.target.value)}
                    placeholder="e.g. Java Practice"
                    required
                />
            </div>

            <div className="form-field">
                <label htmlFor="programming-language">
                    Programming Language
                </label>
                <input
                    id="programming-language"
                    type="text"
                    value={programmingLanguage}
                    onChange={(event) =>
                        setProgrammingLanguage(event.target.value)
                    }
                    placeholder="e.g. Java, Python, JavaScript"
                    required
                />
            </div>

            <button className="btn btn-primary" type="submit">
                + Create Room
            </button>

        </form>
    );
}

export default CreateRoom;
