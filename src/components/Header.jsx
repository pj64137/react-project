import React from 'react'
import { Link } from "react-router-dom"
import logo from "../assets/logo.svg"

export default function Header() {
  return (
    <header className="shadow-md bg-white">
      <div className="max-w-5xl mx-auto">
        <div className='header-main flex items-center justify-between px-6 py-4'>

          <div>
              <img src={logo} alt="Logo" className="h-12 w-auto object-contain" />
          </div>

          <nav className="flex items-center gap-6">

            <Link to="/" className="hover:text-blue-500">Home</Link>
            <Link to="/about" className="hover:text-blue-500">About</Link>

            <div className="relative group inline-block">
  
              <button className="hover:text-blue-500">
                Service
              </button>

              {/* invisible hover bridge */}
              <div className="absolute left-0 top-full h-2 w-full"></div>

              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-md p-3 space-y-2 z-50">
                
                <Link to="/service/automobile" className="block hover:text-blue-500">
                  Automobile Logistic
                </Link>

                <Link to="/service/mobile" className="block hover:text-blue-500">
                  Mobile
                </Link>

                <Link to="/service/static" className="block hover:text-blue-500">
                  Static
                </Link>

              </div>

            </div>

            <Link to="/contact">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Contact Us
              </button>
            </Link>

          </nav>

        </div>
      </div>
    </header>
  )
}