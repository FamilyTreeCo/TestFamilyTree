import React, { useState, useEffect } from "react";
import Landing from "./Landing";
import Dashboard from "./Dashboard";
import { useAuth } from "./AuthContext";


export default function App() {
  const { user } = useAuth();
  const [darkMode, setDarkMode] = useState(false);


  useEffect(() => {
  if (darkMode) document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");
  }, [darkMode]);


  return (
    <div className="bg-beige dark:bg-gray-900 text-pine dark:text-beige min-h-screen">
      {user ? (<Dashboard toggleDarkMode={() => setDarkMode(!darkMode)} darkMode={darkMode} />) 
            : (<Landing />)
      }
    </div>
  );
}