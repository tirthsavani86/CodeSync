
import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [data, setData] = useState({
        name: "Alex Morgan",
        email: "alex@example.com",
        username: "alexmorgan"
    });

    const login = () => {
        setIsAuthenticated(true);
    };

    const logout = () => {
        setIsAuthenticated(false);
    };

    return (
        <UserContext.Provider
            value={{
                isAuthenticated,
                login,
                logout,
                data,
                setData
            }}
        >
            {children}
        </UserContext.Provider>
    );
}
