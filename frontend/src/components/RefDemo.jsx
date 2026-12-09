import { useRef } from "react";

function RefDemo() {
    const roomNameRef = useRef(null);

    function focusRoomInput() {
        roomNameRef.current.focus();
    }

    return (
        <div>
            <h2>useRef Demonstration</h2>

            <input
                ref={roomNameRef}
                type="text"
                placeholder="Enter room name"
            />

            <button
                type="button"
                onClick={focusRoomInput}
            >
                Focus Input
            </button>
        </div>
    );
}

export default RefDemo;
