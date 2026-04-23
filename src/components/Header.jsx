import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <nav className="fixed w-full flex justify-between items-center px-6 py-4 bg-black text-white shadow-md">
      <h1 className="text-xl font-bold">PhysioPlus</h1>

      <div className="space-x-4">
        {/* <Link to="/login" className="hover:underline">Login</Link> */}
        <Link to="/login" className="bg-white text-black font-bold px-4 py-1 rounded-lg">
          Login
        </Link>
      </div>
    </nav>
  )
}

export default Header