
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getRooms } from "../api";

import CreateRoom from "../components/CreateRoom.jsx";
import RoomList from "../components/RoomList.jsx";
import { UserContext } from "../context/UserContext";
import { btnGhost, card, headingText } from "../components/ui.js";

const sectionTitle = `mb-[0.35rem] text-2xl font-bold tracking-[-0.03em] ${headingText}`;
const sectionSub = "text-[0.95rem]";

function Dashboard() {
    const [rooms, setRooms] = useState([]);
    const [joinedRoom, setJoinedRoom] = useState(null);

    const { data } = useContext(UserContext);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Add newly created room to the existing list
    function handleRoomCreated(newRoom) {
        setRooms((previousRooms) => {
            const alreadyExists = previousRooms.some(
                (room) => room._id === newRoom._id
            );

            if (alreadyExists) {
                return previousRooms;
            }

            return [newRoom, ...previousRooms];
        });
    }

    // Select a room
    function handleJoinRoom(room) {
        setJoinedRoom(room);
    }

    // Fetch existing rooms from MongoDB
    useEffect(() => {
        let isMounted = true;

        const fetchRooms = async () => {
            try {
                setLoading(true);
                setError("");

                const fetchedRooms = await getRooms();

                if (isMounted) {
                    setRooms(fetchedRooms);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchRooms();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main className="dashboard-page mx-auto min-h-screen w-[min(calc(100%-2rem),1200px)] py-8 min-[651px]:w-[min(calc(100%-3rem),1200px)] min-[651px]:py-12">

            {/* Dashboard Header */}
            <header className="mb-10 flex flex-col items-start gap-5 min-[651px]:flex-row min-[651px]:items-center min-[651px]:justify-between min-[651px]:gap-8">

                <div>
                    <p className="mb-2 text-[0.8rem] font-bold tracking-[0.12em] text-sky-600 dark:text-[#38BDF8]">
                        YOUR WORKSPACE
                    </p>

                    <h1 className={`mb-2 text-[clamp(2rem,4vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.04em] ${headingText}`}>
                        CodeSync Dashboard
                    </h1>

                    <p>Manage your coding rooms and collaborate with others.</p>
                </div>

                <Link to="/" className={btnGhost}>
                    Back to Landing Page
                </Link>

            </header>

            {/* User Information */}
            <div className="mb-8">
                <h2 className={`mb-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] ${headingText}`}>
                    Welcome back, {data?.name || "User"}!
                </h2>

                <p>{data?.email}</p>
                <p>{data?.username}</p>
            </div>

            {/* Dashboard Summary */}
            <section className="mb-8 grid grid-cols-1 gap-5 min-[651px]:grid-cols-2">

                <div className={`${card} p-6`}>
                    <p className={sectionSub}>Total Rooms</p>

                    <h2 className={`my-[0.4rem] text-[2rem] font-bold ${headingText}`}>
                        {rooms.length}
                    </h2>

                    <span className="text-[0.85rem]">
                        Your created coding rooms
                    </span>
                </div>

                <div className={`${card} p-6`}>
                    <p className={sectionSub}>Workspace</p>

                    <h2 className={`my-[0.4rem] text-[2rem] font-bold ${headingText}`}>
                        Ready
                    </h2>

                    <span className="text-[0.85rem]">
                        Create a room and start coding
                    </span>
                </div>

            </section>

            {/* Create Room Section */}
            <section className={`${card} mb-12 p-5 min-[651px]:p-7`}>

                <div className="mb-6">
                    <h2 className={sectionTitle}>
                        Create a New Room
                    </h2>

                    <p className={sectionSub}>
                        Choose a name and programming language for your room.
                    </p>
                </div>

                <CreateRoom onRoomCreated={handleRoomCreated} />

            </section>

            {/* Existing Rooms Section */}
            <section className="dashboard-rooms mb-10">

                <div className="mb-6">
                    <h2 className={sectionTitle}>
                        Your Rooms
                    </h2>

                    <p className={sectionSub}>
                        Open one of your existing coding rooms.
                    </p>
                </div>

                {loading && (
                    <p className="py-6 text-center">
                        Loading rooms...
                    </p>
                )}

                {!loading && error && (
                    <p className="error-message py-4" role="alert">
                        {error}
                    </p>
                )}

                {!loading && !error && rooms.length === 0 && (
                    <div className={`${card} p-8 text-center`}>
                        <h3 className={`mb-2 text-lg font-semibold ${headingText}`}>
                            No rooms yet
                        </h3>

                        <p className="text-sm">
                            Create your first coding room to get started!
                        </p>
                    </div>
                )}

                {!loading && !error && rooms.length > 0 && (
                    <RoomList
                        rooms={rooms}
                        onJoinRoom={handleJoinRoom}
                    />
                )}

            </section>

            {/* Selected Room Information */}
            {joinedRoom && (
                <div
                    className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-sky-600/20 bg-sky-600/6 px-[1.4rem] py-[1.2rem] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/8 min-[651px]:flex-row min-[651px]:items-center min-[651px]:justify-between"
                    role="status"
                >
                    <div>
                        <strong className={headingText}>
                            Room selected: {joinedRoom.name}
                        </strong>

                        <p className="mt-1 break-all text-[0.85rem]">
                            Language: {joinedRoom.language}
                            {" · "}
                            ID: {joinedRoom._id}
                        </p>
                    </div>

                    <button
                        type="button"
                        className={btnGhost}
                        onClick={() => setJoinedRoom(null)}
                    >
                        Dismiss
                    </button>
                </div>
            )}

        </main>
    );
}

export default Dashboard;
