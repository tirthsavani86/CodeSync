import { useState, useContext } from "react";
import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import CreateRoom from "./components/CreateRoom.jsx";
import RoomList from "./components/RoomList.jsx";
import { btnPrimary, btnGhost, card, headingText } from "./components/ui.js";

import { UserContext } from "./context/UserContext";

const sectionTitle = `mb-[0.35rem] text-2xl font-bold tracking-[-0.03em] ${headingText}`;
const sectionSub = "text-[0.95rem]";

function App() {
    const [rooms, setRooms] = useState([]);
    const [showDashboard, setShowDashboard] = useState(false);
    const [joinedRoom, setJoinedRoom] = useState(null);
    const { data } = useContext(UserContext);

    function addRoom(roomDetails) {
        const newRoom = {
            id: crypto.randomUUID(),
            name: roomDetails.roomName,
            language: roomDetails.programmingLanguage
        };

        setRooms(previousRooms => [...previousRooms, newRoom]);
    }

    function handleJoinRoom(room) {
        setJoinedRoom(room);
    }

    if (showDashboard) {

        return (

            <main className="dashboard-page mx-auto min-h-screen w-[min(calc(100%-2rem),1200px)] py-8 min-[651px]:w-[min(calc(100%-3rem),1200px)] min-[651px]:py-12">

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

                    <button
                        className={btnGhost}
                        type="button"
                        onClick={() => setShowDashboard(false)}
                    >
                        ← Back to Landing Page
                    </button>

                </header>

                <div>
                    <h2 className={`mb-8 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] ${headingText}`}>
                        Welcome back, {data.name}!
                    </h2>
                    <p>{data.email}</p>
                    <p>{data.username}</p>
                </div>

                <section className="mb-8 grid grid-cols-1 gap-5 min-[651px]:grid-cols-2">

                    <div className={`${card} p-6`}>
                        <p className={sectionSub}>Total Rooms</p>
                        <h2 className={`my-[0.4rem] text-[2rem] font-bold ${headingText}`}>{rooms.length}</h2>
                        <span className="text-[0.85rem]">Your created coding rooms</span>
                    </div>

                    <div className={`${card} p-6`}>
                        <p className={sectionSub}>Workspace</p>
                        <h2 className={`my-[0.4rem] text-[2rem] font-bold ${headingText}`}>Ready</h2>
                        <span className="text-[0.85rem]">Create a room and start coding</span>
                    </div>

                </section>

                <section className={`${card} mb-12 p-5 min-[651px]:p-7`}>

                    <div className="mb-6">
                        <h2 className={sectionTitle}>Create a New Room</h2>
                        <p className={sectionSub}>Choose a name and programming language for your room.</p>
                    </div>

                    <CreateRoom onCreateRoom={addRoom} />

                </section>

                <section className="dashboard-rooms mb-8">

                    <div className="mb-6">
                        <h2 className={sectionTitle}>Your Rooms</h2>
                        <p className={sectionSub}>Open one of your existing coding rooms.</p>
                    </div>

                    <RoomList
                        rooms={rooms}
                        onJoinRoom={handleJoinRoom}
                    />

                </section>

                {joinedRoom && (
                    <div
                        className="mt-8 flex flex-col items-start gap-4 rounded-xl border px-[1.4rem] py-[1.2rem]
                                   min-[651px]:flex-row min-[651px]:items-center min-[651px]:justify-between
                                   border-sky-600/20 bg-sky-600/6
                                   dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/8"
                        role="status"
                    >

                        <div>
                            <strong className={headingText}>Room selected: {joinedRoom.name}</strong>
                            <p className="mt-1 text-[0.85rem] wrap-anywhere">
                                Language: {joinedRoom.language}
                                {" · "}
                                ID: {joinedRoom.id}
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

    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Features />
            <Footer />

            <section
                className={`${card} mx-4 mt-4 mb-12 flex flex-col items-center gap-3 px-6 py-12 text-center min-[651px]:mx-[6vw]`}
            >

                <h2 className={`text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] ${headingText}`}>
                    Ready to collaborate?
                </h2>
                <p className="mb-2 max-w-136">
                    Open your CodeSync workspace and manage your coding rooms.
                </p>

                <button
                    className={`${btnPrimary} mt-2`}
                    type="button"
                    onClick={() => setShowDashboard(true)}
                >
                    Open Dashboard →
                </button>

            </section>

        </>
    );
}

export default App;
