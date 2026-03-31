"use client";

import Link from "next/link";
import React, { useContext, useState } from "react";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuContent,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, LogOut, User, Heart, Trash2 } from "lucide-react";
import { ThemeContext } from "@/context/ContextProvider";
import { useAuth } from "@/context/AuthContext";

export default function NavBar() {
  const pathname = usePathname();
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const { user, logoutUser, wishlist, removeFromWishlist } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => pathname === path;

  const activeClass =
    "text-red-500 font-semibold border-b-2 border-red-500 pb-1";
  const normalClass = "hover:text-red-500 transition-colors font-medium";

  const AuthButton = ({ mobile = false }) => {
    if (user) {
      return (
        <div
          className={`flex ${mobile ? "flex-col space-y-3" : "items-center space-x-4"}`}
        >
          {!mobile && (
            <span className="text-sm font-medium flex items-center gap-1">
              <User size={16} /> {user.name}
            </span>
          )}
          <Button
            variant="destructive"
            size={mobile ? "lg" : "sm"}
            onClick={() => {
              logoutUser();
              if (mobile) setMobileOpen(false);
            }}
            className={mobile ? "w-full justify-center" : ""}
          >
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      );
    }

    return (
      <Link
        href="/login"
        onClick={() => mobile && setMobileOpen(false)}
        className={mobile ? "w-full" : ""}
      >
        <Button
          variant="default"
          size={mobile ? "lg" : "sm"}
          className={
            mobile
              ? "w-full justify-center bg-blue-600 hover:bg-blue-700"
              : "bg-blue-600 hover:bg-blue-700"
          }
        >
          <LogIn className="mr-2 h-4 w-4" /> Login
        </Button>
      </Link>
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full shadow-sm border-b ${isDarkMode ? "bg-gray-900 text-white border-gray-800" : "bg-white text-black border-gray-100"}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        <div className="flex-shrink-0">
          <Link href="/" className="font-extrabold text-2xl tracking-tighter">
            DAILY <span className="text-red-600">NEWS</span>
          </Link>
        </div>

        {/* --- Desktop Menu --- */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link
            href="/news"
            className={isActive("/news") ? activeClass : normalClass}
          >
            News
          </Link>

          {user && (
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:text-red-500">
                    <Heart
                      size={16}
                      className="mr-1 text-red-500 fill-red-500"
                    />
                    Wishlist ({wishlist.length})
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div
                      className={`p-4 w-80 shadow-xl rounded-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
                    >
                      <h3 className="font-bold border-b pb-2 mb-3">
                        Saved News
                      </h3>
                      {wishlist.length === 0 ? (
                        <p className="text-sm text-center py-2 text-gray-500">
                          No items
                        </p>
                      ) : (
                        <ul className="space-y-3 max-h-60 overflow-y-auto">
                          {wishlist.map((item) => (
                            <li
                              key={item._id}
                              className="flex justify-between items-center gap-2"
                            >
                              <Link
                                href={`/news/${item._id}`}
                                className="text-xs hover:text-red-500 truncate"
                              >
                                {item.title}
                              </Link>
                              <button
                                onClick={() => removeFromWishlist(item._id)}
                                className="text-gray-400 hover:text-red-600"
                              >
                                <Trash2 size={14} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          )}

          <Link
            href="/about"
            className={isActive("/about") ? activeClass : normalClass}
          >
            About
          </Link>

          <div className="flex items-center space-x-6 border-l pl-8 border-gray-200 dark:border-gray-700">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={toggleTheme}
            >
              <span className="text-xs font-bold opacity-60">Dark</span>
              <Switch checked={isDarkMode} />
            </div>
            <AuthButton />
          </div>
        </div>

        {/* --- Mobile Trigger --- */}
        <div className="lg:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2">
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* --- Mobile Menu --- */}
      {mobileOpen && (
        <div
          className={`lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto ${isDarkMode ? "bg-gray-900" : "bg-white"}`}
        >
          <div className="flex flex-col p-6 space-y-6">
            <ul className="flex flex-col space-y-6 text-xl font-semibold border-b pb-6">
              <li>
                <Link href="/news" onClick={() => setMobileOpen(false)}>
                  News Feed
                </Link>
              </li>

              {/* Mobile Wishlist (Scrollable List instead of Dropdown) */}
              {user && (
                <li className="space-y-4">
                  <div className="flex items-center text-red-500 gap-2">
                    <Heart size={20} className="fill-red-500" />
                    <span>Wishlist ({wishlist.length})</span>
                  </div>
                  {wishlist.length > 0 ? (
                    <div
                      className={`p-4 rounded-lg max-h-48 overflow-y-auto ${isDarkMode ? "bg-gray-800" : "bg-gray-100"}`}
                    >
                      <ul className="space-y-4">
                        {wishlist.map((item) => (
                          <li
                            key={item._id}
                            className="flex justify-between items-center gap-2"
                          >
                            <Link
                              href={`/news/${item._id}`}
                              onClick={() => setMobileOpen(false)}
                              className="text-sm truncate w-full"
                            >
                              {item.title}
                            </Link>
                            <button
                              onClick={() => removeFromWishlist(item._id)}
                              className="text-red-500"
                            >
                              <Trash2 size={16} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 ml-7">No saved news.</p>
                  )}
                </li>
              )}

              <li>
                <Link href="/about" onClick={() => setMobileOpen(false)}>
                  About Us
                </Link>
              </li>
            </ul>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-100 dark:bg-gray-800">
                <span className="font-bold">Dark Appearance</span>
                <Switch checked={isDarkMode} onCheckedChange={toggleTheme} />
              </div>
              <AuthButton mobile />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
