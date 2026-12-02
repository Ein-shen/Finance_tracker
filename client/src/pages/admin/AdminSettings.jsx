import React from 'react'
import { Toogle, useTheme } from "../user/Toogle" // adjust path to where Toogle.jsx actually lives
import { Sun, Moon } from 'lucide-react'

import { ChevronRight } from 'lucide-react'
import { Adminsignout } from './Adminsignout'

export const AdminSettings = () => {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  return (
   <div className="flex flex-col gap-15 h-screen pt-10">

      <div className="flex flex-row px-4 sm:px-8 md:px-12 lg:px-20 animate-fade-in animation-delay-100">
        <h1 className="font-mono text-2xl">Admin settings</h1>
      </div>

      <div className="theme-card py-4 space-y-4 theme-border border px-3 rounded-md w-[70%] mx-auto flex flex-col justify-center items-stretch animate-fade-in animation-delay-200">
  
        {/* Theme Toggle Item */}
        <div className="w-full border-b pb-4 px-6 sm:px-8 md:px-12 lg:px-5 flex flex-row justify-between items-center">
          <span className="flex items-center gap-3 font-mono">
            {isLight ? (
              <>
                Light Mode
                <Sun className="w-5 h-5" />
              </>
            ) : (
              <>
                Dark Mode
                <Moon className="w-5 h-5" />
              </>
            )}
          </span>

          <Toogle />
        </div>

        {/* About Button */}
        <button 
          className="w-full border-b pb-4 px-6 sm:px-8 md:px-12 lg:px-5 font-mono text-md transition-colors hover:opacity-80 flex items-center justify-between"
          onClick={() => {
            setShowOpen(false)
            handleNavigate('/dashboard/about')
          }}
        >
          <span>About</span>
          <ChevronRight size={25} />
        </button>

        {/* Support Button */}
        <button
          className="w-full border-b pb-4 px-6 sm:px-8 md:px-12 lg:px-5 font-mono text-md transition-colors hover:opacity-80 flex items-center justify-between"
          onClick={() => {
            setShowOpen(false)
            handleNavigate('/dashboard/support')
          }}
        >
          <span>Support</span>
          <ChevronRight size={25} />
        </button>

        {/* Help Button */}
        <button
          className="w-full border-b pb-4 px-6 sm:px-8 md:px-12 lg:px-5 font-mono text-md transition-colors hover:opacity-80 flex items-center justify-between"
          onClick={() => {
            setShowOpen(false)
            handleNavigate('/dashboard/help')
          }}
        >
          <span>Ask for help </span>
          <ChevronRight size={25} />
        </button>

        {/* Language Button */}
        <button
          className="w-full pb-4 border-b px-6 sm:px-8 md:px-12 lg:px-5 font-mono text-md transition-colors hover:opacity-80 flex items-center justify-between"
          onClick={() => {
            setShowOpen(false)
            handleNavigate('')
          }}
        >
          <span>Language</span>
          <ChevronRight size={25} />
        </button>


         
          <Adminsignout />       
       

        
        
      </div>
    </div>
    
  )
}