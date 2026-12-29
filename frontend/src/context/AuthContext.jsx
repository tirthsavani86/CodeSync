
import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const isAuthenticated = !!user;

    useEffect(() => {

        const checkAuth = async () => {

            try {

                const response = await fetch(
                    "http://localhost:5000/api/auth/me",
                    {
                        credentials: "include"
                    }
                );

                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                }

            } catch (error) {

                console.error("Authentication check failed", error);

            } finally {

                setIsLoading(false);
            }
        };

        checkAuth();

    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            );

            if (!response.ok) {
                throw new Error("Logout request failed");
            }

        } catch (error) {

            console.error("Logout failed:", error);

        } finally {

            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                login,
                logout,
                isAuthenticated,
                isLoading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContext;
