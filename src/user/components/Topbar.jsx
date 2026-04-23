import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Topbar() {
const navigate=useNavigate()
  const logout=()=>{
    sessionStorage.clear()
    navigate('/')

  }
  return (
      <div className="fixed z-10 p-4 bg-black shadow flex justify-between w-full">
      <h1 className="text-xl font-semibold">PhysioPlus</h1>
      <button onClick={logout} className="bg-white text-black px-4 py-1 rounded">
        Logout
      </button>
    </div>
  )
}

export default Topbar