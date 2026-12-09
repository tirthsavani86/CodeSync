import { createContext, useState } from "react";

const UserContext = createContext();

function UserProvider({ children }) {

    const [data, setData] = useState({
        name: "Alex Morgan",
        email: "alex@example.com",
        username: "alexmorgan"
    });

    return (
        <UserContext.Provider value={{ data, setData }}>
            {children}
        </UserContext.Provider>
    );
}

export { UserContext, UserProvider };
