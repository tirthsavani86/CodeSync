import { useState } from "react";
import { btnPrimary, headingText, inputStyle } from "./ui.js";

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
        <form
            className="grid grid-cols-1 items-end gap-4
                       min-[651px]:grid-cols-2
                       min-[901px]:grid-cols-[1fr_1fr_auto]"
            onSubmit={Submitted}
        >

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="room-name"
                    className={`text-sm font-semibold ${headingText}`}
                >
                    Room Name
                </label>

                <input
                    id="room-name"
                    type="text"
                    value={roomName}
                    onChange={(event) => setRoomName(event.target.value)}
                    placeholder="e.g. Java Practice"
                    required
                    className={inputStyle}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="programming-language"
                    className={`text-sm font-semibold ${headingText}`}
                >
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
                    className={inputStyle}
                />
            </div>

            <button
                className={`${btnPrimary} min-h-11 w-full
                            min-[651px]:col-span-2 min-[651px]:w-auto min-[651px]:justify-self-start
                            min-[901px]:col-span-1`}
                type="submit"
            >
                + Create Room
            </button>

        </form>
    );
}

export default CreateRoom;
