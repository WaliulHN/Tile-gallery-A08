"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkSession = async () => {
      try {
        const session = await authClient.getSession();
        if (session.data) {
          setUser(session.data.user);
        }
      } catch (error) {
        console.error("Session check error:", error);
      }
      setLoading(false);
    };
    checkSession();
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    setUser(null);
    window.location.href = "/";
  };

 
  if (!mounted) {
    return (
      <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                </svg>
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                TileGallery
              </span>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="loading loading-spinner loading-sm text-cyan-500"></span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
     
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
            
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-400/50 group-hover:scale-110 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                </svg>
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                TileGallery
              </span>
            </Link>
          </div>

        
          <div className="hidden md:flex items-center gap-1">
            <Link 
              href="/" 
              className="px-5 py-2.5 text-sm font-bold text-slate-300 hover:text-cyan-400 rounded-lg hover:bg-slate-800/50 transition-all duration-200"
            >
              Home
            </Link>
            <Link 
              href="/all-tiles" 
              className="px-5 py-2.5 text-sm font-bold text-slate-300 hover:text-purple-400 rounded-lg hover:bg-slate-800/50 transition-all duration-200"
            >
              All Tiles
            </Link>
            {user && (
              <Link 
                href="/my-profile" 
                className="px-5 py-2.5 text-sm font-bold text-slate-300 hover:text-cyan-400 rounded-lg hover:bg-slate-800/50 transition-all duration-200"
              >
                My Profile
              </Link>
            )}
          </div>

        
          <div className="flex items-center gap-3">
            {loading ? (
              <span className="loading loading-spinner loading-md text-cyan-500"></span>
            ) : user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link href="/my-profile" className="avatar group">
                  <div className="w-11 h-11 rounded-full ring-2 ring-cyan-500 ring-offset-2 ring-offset-slate-900 group-hover:ring-purple-500 transition-all">
                    <img
                      src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "User")}&background=06b6d4&color=fff`}
                      alt="Profile"
                      className="object-cover"
                    />
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white border-none shadow-lg shadow-red-600/30"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="btn btn-sm bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white border-none shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-105 transition-all duration-200 px-6 font-bold"
              >
                Login
              </Link>
            )}

            <button
              className="md:hidden btn btn-ghost btn-circle text-slate-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800 space-y-2">
            <Link 
              href="/" 
              className="block px-4 py-3 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-all font-semibold" 
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/all-tiles" 
              className="block px-4 py-3 rounded-lg text-slate-300 hover:text-purple-400 hover:bg-slate-800 transition-all font-semibold" 
              onClick={() => setMenuOpen(false)}
            >
              All Tiles
            </Link>
            {user ? (
              <>
                <Link 
                  href="/my-profile" 
                  className="block px-4 py-3 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-all font-semibold" 
                  onClick={() => setMenuOpen(false)}
                >
                  My Profile
                </Link>
                <button
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className="block w-full text-left px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-all font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                className="block mx-4 px-4 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-center font-bold shadow-lg" 
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}