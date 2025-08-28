import React, { createContext, useContext, useState } from "react";


const AuthContext = createContext();


export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);


    const login = (email, password) => {
        setUser({ id: "u1", name: "Test User", email, avatar: null });
    };


    const signup = (email, password) => {
        setUser({ id: "u1", name: "", email, avatar: null, newUser: true });
    };


    const logout = () => setUser(null);


    const forgotPassword = (email) => alert(`Password reset sent to ${email}`);


    const updateProfile = (profile) => {
        setUser((prev) => ({ ...prev, ...profile, newUser: false }));
    };


    return (
        <AuthContext.Provider value={{ user, login, signup, logout, forgotPassword, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}


export const useAuth = () => useContext(AuthContext);
