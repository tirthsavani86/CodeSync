
function RoomCard({ room, onJoinRoom }) {
    return (
        <article className="room-card card">

            <div className="room-card-top">
                <span className="room-icon">{"</>"}</span>
                <span className="room-lang">{room.language}</span>
            </div>

            <h3>{room.name}</h3>

            <p className="room-id">
                Room ID: <span>{room._id}</span>
            </p>

            <button
                className="btn btn-ghost room-join-btn"
                type="button"
                onClick={() => onJoinRoom(room)}
            >
                Join Room →
            </button>

        </article>
    );
}

export default RoomCard;
