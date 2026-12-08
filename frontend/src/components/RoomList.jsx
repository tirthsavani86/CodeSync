
import RoomCard from "./RoomCard.jsx";

function RoomList({ rooms, onJoinRoom }) {

    if (rooms.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">{"</>"}</span>
                <h3>No rooms available yet</h3>
                <p>Create your first coding room to get started.</p>
            </div>
        );
    }

    return (
        <div className="room-grid">
            {rooms.map((room) => (
                <RoomCard
                    key={room.id}
                    room={room}
                    onJoinRoom={onJoinRoom}
                />
            ))}
        </div>
    );
}

export default RoomList;
