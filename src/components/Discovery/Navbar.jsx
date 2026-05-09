import { Search, Menu } from "lucide-react";
import SideNav from "./SideNav";
import { useState } from "react";

export default function Navbar({ setIsOpen }) {

 

  return (

    <>
      <nav className="w-full bg-[#0f172a] border-b border-white/10 sticky z-1">

        <div className=" container mx-auto px-4 sm:px-6">

          <div className="h-16 sm:h-20 flex items-center justify-between">

            <div className="flex items-center gap-3 group cursor-pointer">

              {/* Logo */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 shadow-lg shadow-purple-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">

                <Search className="w-5 h-5 text-white" />

              </div>


              {/* Logo Name */}
              <h1 className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight transition-all duration-300 group-hover:text-purple-400">
                Pandy AI 
              </h1>

            </div>

            {/* Menu Button */}
            <button onClick={() => setIsOpen(true)}
              className="md:hidden w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-2xl
              bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 shadow-lg shadow-purple-500/30 transition-all duration-300 cursor-pointer">

              <Menu className="w-5 h-5 text-white"  />

            </button>
          </div>

        </div>

      </nav>



    </>
  )
}