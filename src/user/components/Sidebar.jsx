import React from 'react'
import { Link } from 'react-router-dom'

function Sidebar() {
  return (
     <div className="w-64 h-screen mt-15 bg-gray-600  shadow border-b text-white p-5 fixed">
      <h2 className="text-2xl font-bold mb-8">PhysioPlus</h2>

    
        <>
          <Link to="/user-dash" className="block mb-3">Dashboard</Link>
          <Link to="/user-book" className="block mb-3">Book Appointment</Link>
          <Link to="/user-appointments" className="block mb-3">My Appointments</Link>
          <Link to="/user-profile" className="block">Profile</Link>
        </>
     

      
    </div>
  )
}

export default Sidebar