"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner"; // Sonner toast import

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("news_user");
    const savedWishlist = localStorage.getItem("news_wishlist");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    setLoading(false);
  }, []);

  // Login/Register success hole toast dekhano
  const loginUser = async (email, password) => {
    const loggedInUser = { email, name: email.split("@")[0], id: Date.now() };
    setUser(loggedInUser);
    localStorage.setItem("news_user", JSON.stringify(loggedInUser));
    toast.success("Login Successful! Welcome back.");
    return true;
  };

  const registerUser = async (userData) => {
    setUser(userData);
    localStorage.setItem("news_user", JSON.stringify(userData));
    toast.success("Registration Successful! Welcome to Daily News.");
    return true;
  };

  const logoutUser = () => {
    setUser(null);
    setWishlist([]); // Logout hole wishlist clear
    localStorage.removeItem("news_user");
    localStorage.removeItem("news_wishlist");
    toast.info("Logged out successfully.");
  };

  // Wishlist Functions
  const addToWishlist = (news) => {
    const exists = wishlist.find((item) => item._id === news._id);
    if (exists) {
      toast.warning("Already in wishlist!");
      return;
    }
    const newWishlist = [...wishlist, news];
    setWishlist(newWishlist);
    localStorage.setItem("news_wishlist", JSON.stringify(newWishlist));
    toast.success("Added to wishlist!");
  };

  const removeFromWishlist = (id) => {
    const newWishlist = wishlist.filter((item) => item._id !== id);
    setWishlist(newWishlist);
    localStorage.setItem("news_wishlist", JSON.stringify(newWishlist));
    toast.error("Removed from wishlist.");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        wishlist,
        loginUser,
        logoutUser,
        registerUser,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
