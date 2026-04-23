import React from 'react'
import { Link } from 'react-router-dom'

function SideBar() {
    return (
        <>
            <div className="w-64 h-screen mt-15 bg-gray-600  shadow border-b text-white p-5 fixed">
                <h2 className="text-2xl font-bold mb-8">PhysioPlus</h2>


                
                    <Link to="/doc-dash" className="block mb-3">Dashboard</Link>
                    <Link to="/doc-app" className="block mb-3">Appointments</Link>
                    <Link to="/doc-profile" className="block">Profile</Link>
               



            </div>
        </>
    )
}

export default SideBar