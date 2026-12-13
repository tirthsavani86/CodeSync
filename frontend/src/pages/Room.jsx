import { useParams, Link } from "react-router-dom";

function Room() {
    const { roomId } = useParams();

    return (
        <div className="min-h-screen bg-bg text-text">
            
            <header className="flex items-center justify-between border-b border-text/20 px-6 py-4">
            
                <Link to="/dashboard" className="text-2xl font-bold text-heading"> Code<span className="text-primary">Sync</span> </Link>
                <Link to="/dashboard" className="rounded-lg border border-text/20 px-4 py-2 text-sm text-text transition hover:bg-card" > Back to Dashboard </Link>
           
            </header>

            <main className="mx-auto max-w-6xl px-6 py-12">
                
                <div className="mb-8">
                
                    <p className="mb-2 text-sm font-medium text-accent"> Collaborative Workspace </p>
                    <h1 className="text-3xl font-bold text-heading"> Coding Room </h1>
                    <p className="mt-2 text-text"> Welcome to your collaborative coding session. </p>
                
                </div>

                <div className="rounded-xl border border-text/20 bg-card p-6">
                   
                    <h2 className="mb-3 text-lg font-semibold text-heading"> Room Information </h2>
                    <p className="text-sm text-text"> Room ID: </p>
                    <p className="mt-1 break-all font-mono text-lg font-semibold text-accent"> {roomId} </p>
              
                </div>

                <div className="mt-6 flex min-h-400 items-center justify-center rounded-xl border border-text/20 bg-card p-6">
                   
                    <div className="text-center">
                   
                        <h2 className="text-xl font-semibold text-heading"> Code Editor </h2>
                        <p className="mt-2 text-text"> Your Monaco Editor will be added here. </p>
                        
                    </div>
               
                </div>
           
            </main>
        
        </div>
    
    );
}

export default Room;