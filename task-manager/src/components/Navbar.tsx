import React from "react";
import { Link } from "react-router-dom";
import { UserButton, SignedIn, SignedOut } from "@clerk/clerk-react";

export default function Navbar() {
    return (
        <nav className="
      w-full 
      bg-[#1E1E28]
      border-b 
      border-[#32323f]
      px-6 py-4 
      flex justify-between items-center
      shadow-[0_0_15px_rgba(90,143,255,0.15)]
      backdrop-blur-md
    ">
            {/* Logo */}
            <Link
                to="/"
                className="
          text-2xl 
          font-semibold 
          text-[#F4F4FF] 
          tracking-wide
          hover:text-[#8fb2ff]
          transition
          drop-shadow-[0_0_6px_rgba(255,255,255,0.25)]
        "
            >
                Task Manager
            </Link>

            {/* Right Section */}
            <div className="flex items-center gap-6">

                <SignedIn>
                    <Link
                        to="/"
                        className="
              text-[#D7D7E5] 
              hover:text-[#8fb2ff] 
              transition text-sm
            "
                    >
                        Home
                    </Link>
                </SignedIn>

                {/* Dashboard link only if signed in */}
                <SignedIn>
                    <Link
                        to="/dashboard"
                        className="
              text-[#D7D7E5] 
              hover:text-[#8fb2ff] 
              transition text-sm
            "
                    >
                        Dashboard
                    </Link>
                </SignedIn>



                {/* Show Login if signed out */}
                <SignedOut>
                    <Link
                        to="/sign-in"
                        className="
              text-[#D7D7E5] 
              hover:text-[#8fb2ff] 
              transition text-sm
            "
                    >
                        Login
                    </Link>
                </SignedOut>

                {/* Clerk User Profile */}
                <SignedIn>
                    <UserButton
                        appearance={{
                            elements: {
                                avatarBox: `
                  w-9 h-9
                  ring-2 ring-[#5A8FFF] 
                  rounded-full
                  shadow-[0_0_10px_rgba(90,143,255,0.4)]
                `
                            }
                        }}
                    />
                </SignedIn>
            </div>
        </nav>
    );
}
