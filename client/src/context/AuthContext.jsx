import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkAuth() {
            try {
                const response = await api.get("/users/profile");
                setUser(response.data.user);
            } catch(error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        } 
        checkAuth();
    },[]);

    return (
        <AuthContext.Provider value = {{user,setUser,loading}}>
        {children}
        </AuthContext.Provider>
    );
}