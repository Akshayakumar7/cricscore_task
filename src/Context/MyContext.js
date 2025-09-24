// MyContext.js
import { createContext, useContext, useState } from 'react';

// 1. Create context
const MyContext = createContext();

// 2. Create provider
export const MyProvider = ({ children }) => {
    const [user, setUser] = useState("Guest");

    return (
        <MyContext.Provider value={{ user, setUser }}>
            {children}
        </MyContext.Provider>
    );
};

// 3. Create custom hook (optional, but cleaner)
export const useMyContext = () => useContext(MyContext);
