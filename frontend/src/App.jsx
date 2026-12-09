import { useState, useContext } from "react";
import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import RefDemo from "./components/RefDemo.jsx";
import CreateRoom from "./components/CreateRoom.jsx";
import RoomList from "./components/RoomList.jsx";

import { UserContext } from "./context/UserContext";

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

            <main className="dashboard-page">
            
                <header className="dashboard-header">

                    <div className="dashboard-title">
                        <p className="eyebrow">YOUR WORKSPACE</p>
                        <h1>CodeSync Dashboard</h1>
                        <p>Manage your coding rooms and collaborate with others.</p>

                    </div>

                    <button
                        className="btn btn-ghost"
                        type="button"
                        onClick={() => setShowDashboard(false)}
                    >
                        ← Back to Landing Page
                    </button>

                </header>

                <div>

                    <h2>Welcome back, {data.name}!</h2>
                    <p> {data.email} </p>
                    <p> {data.username} </p> 

                </div>

                <RefDemo />
                
                <section className="dashboard-overview">
                    
                    <div className="dashboard-stat card">
                    
                        <p>Total Rooms</p>
                        <h2>{rooms.length}</h2>
                        <span>Your created coding rooms</span>
                    
                    </div>

                    <div className="dashboard-stat card">
                    
                        <p>Workspace</p>
                        <h2>Ready</h2>
                        <span>Create a room and start coding</span>
                    
                    </div>
                
                </section>

                <section className="dashboard-panel card">
                    
                    <div className="dashboard-section-heading">
                    
                        <h2>Create a New Room</h2>
                        <p>Choose a name and programming language for your room.</p>
                    
                    </div>

                    <CreateRoom onCreateRoom={addRoom} />
                
                </section>

                <section className="dashboard-rooms">
                
                    <div className="dashboard-section-heading">
                
                        <h2>Your Rooms</h2>
                        <p>Open one of your existing coding rooms.</p>
                
                    </div>

                    <RoomList
                        rooms={rooms}
                        onJoinRoom={handleJoinRoom}
                    />
                </section>

                {joinedRoom && (
                    <div className="joined-banner" role="status">
                
                        <div>
                
                            <strong>Room selected: {joinedRoom.name}</strong>
                            <p>
                                Language: {joinedRoom.language}
                                {" · "}
                                ID: {joinedRoom.id}
                
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-ghost"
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

            <section className="landing-dashboard-cta">
            
                <h2>Ready to collaborate?</h2>
                <p>Open your CodeSync workspace and manage your coding rooms.</p>

                <button
                    className="btn btn-primary"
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