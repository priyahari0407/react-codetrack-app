import { createContext, useEffect, useState } from "react";

//Create context object
export const AuthContext = createContext();
//Create a provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // new
  //Load user from local storage when app starts
  //Auto login if rememberUser exists
  useEffect(() => {
    const savedUser = localStorage.getItem("rememberUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false); // done reading localStorage
  }, []);

  //function to login in apps
  // const login = (username) => {
  //     const newUser = {name:username};
  //     setUser({newUser});
  //     localStorage.setItem("user",JSON.stringify(newUser));
  // };

  const login = (userData) => {
    setUser(userData);
  };

  //funtion to logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("rememberUser"); // clear on logout
  };

  //pass data + functions down through context
  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
