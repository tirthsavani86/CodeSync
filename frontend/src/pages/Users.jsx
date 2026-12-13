
import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await response.json();

                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);

    if (loading) {
        return (
            <p className="p-6 text-center text-text">
                Loading users...
            </p>
        );
    }

    if (error) {
        return (
            <p className="p-6 text-center text-red-500">
                Error: {error}
            </p>
        );
    }

    return (
        <div className="min-h-screen bg-bg p-6 text-text">
            <h1 className="mb-6 text-3xl font-bold text-heading">
                Sample Users
            </h1>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="rounded-xl border border-text/20 bg-card p-5"
                    >
                        <h2 className="text-lg font-semibold text-heading">
                            {user.name}
                        </h2>

                        <p className="mt-2 text-sm text-text">
                            Username: {user.username}
                        </p>

                        <p className="mt-1 break-all text-sm text-accent">
                            {user.email}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Users;
