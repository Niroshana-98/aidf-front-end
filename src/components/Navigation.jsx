import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";
import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

function Navigation() {
  // Get current user data from Clerk to check role
  const { user } = useUser();
  
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if user has admin role
  const isAdmin = user?.publicMetadata?.role === "admin";

  return (
    <nav className="z-50 bg-black/90 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 text-white py-3 rounded-full mx-4 my-3 relative">
      {/* Left side - Logo and Desktop Navigation */}
      <div className="flex items-center space-x-8">
        <Link to="/" className="text-xl font-bold">
          <img 
    src="/logo.png" 
    alt="ASPIRO Logo" 
    className="w-auto h-10 transform group-hover:scale-105 transition-transform duration-200"
  />
        </Link>
        
        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="transition-colors text-sm hover:text-gray-300">
            Home
          </Link>
          
          {/* Admin-only navigation links */}
          {isAdmin && (
            <>
              <Link to="/admin/dashboard" className="transition-colors text-sm hover:text-gray-300">
                Dashboard
              </Link>
              {/*
              <Link to="/admin/create-hotel" className="transition-colors text-sm hover:text-gray-300">
                Create Hotel
              </Link>
              */}
            </>
          )}
        </div>
      </div>

      {/* Right side - Action Buttons */}
      <div className="flex items-center space-x-4">
        {/* Language Selector - Desktop Only */}
        <Button variant="ghost" size="sm" className="text-xs hidden md:flex">
          <Globe className="h-4 w-4 mr-2" />
          EN
        </Button>

        {/* Authentication Buttons - Shown when user is not signed in */}
        <SignedOut>
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-xs hidden md:flex"
          >
            <Link to="/sign-in">Log In</Link>
          </Button>
          <Button
            size="sm"
            asChild
            className="bg-white text-black hover:bg-gray-200 text-xs hidden md:flex"
          >
            <Link to="/sign-up">Sign Up</Link>
          </Button>
        </SignedOut>

        {/* User Profile - Shown when user is signed in */}
        <SignedIn>
          <UserButton />
          <Button
            size="sm"
            asChild
            className="bg-white text-black hover:bg-gray-200 text-xs hidden md:flex"
          >
            <Link to="/profile">My Account</Link>
          </Button>
        </SignedIn>

        {/* Mobile Menu Toggle Button */}
        <div className="relative md:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="relative z-20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          {/* Mobile Dropdown Menu */}
          {isMenuOpen && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl bg-black border border-gray-800 shadow-lg py-2 px-3 animate-in fade-in slide-in-from-top-5 duration-200 z-50"
              style={{ top: "calc(100% + 8px)" }}
            >
              <div className="flex flex-col space-y-3 py-2">
                {/* Home Link */}
                <Link
                  to="/"
                  className="text-sm font-medium hover:text-gray-300 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>

                {/* Admin-only links for mobile */}
                {isAdmin && (
                  <>
                    <Link
                      to="/admin/dashboard"
                      className="text-sm font-medium hover:text-gray-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/admin/create-hotel"
                      className="text-sm font-medium hover:text-gray-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Create Hotel
                    </Link>
                  </>
                )}

                {/* Divider */}
                <div className="h-px bg-white/20 my-1"></div>

                {/* Language Selector - Mobile */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start h-8 px-2"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  EN
                </Button>

                {/* Authentication Links - Mobile (Signed Out) */}
                <SignedOut>
                  <Link
                    to="/sign-in"
                    className="text-sm font-medium hover:text-gray-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Button
                    size="sm"
                    className="bg-white text-black hover:bg-gray-200 w-full mt-2"
                    asChild
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to="/sign-up">Sign Up</Link>
                  </Button>
                </SignedOut>

                {/* Account Link - Mobile (Signed In) */}
                <SignedIn>
                  <Button
                    size="sm"
                    className="bg-white text-black hover:bg-gray-200 w-full mt-2"
                    asChild
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to="/profile">My Account</Link>
                  </Button>
                </SignedIn>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;