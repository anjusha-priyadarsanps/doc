import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
     <div className="h-screen flex flex-col justify-center items-center bg-[url('https://t4.ftcdn.net/jpg/08/94/34/01/360_F_894340194_gzKHb2EyMrJByZxa6989VIx7MWwRVTJs.jpg')] bg-cover text-white text-center">
        
        <h1 className="text-5xl font-bold mb-4">
          Book Doctor Appointments Easily
        </h1>

        <p className="text-lg mb-6">
          Fast • Secure • Reliable Healthcare Booking
        </p>

        <Link to="/login">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
            Get Started
          </button>
        </Link>

      </div>
  )
}

export default Landing