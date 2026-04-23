import React from 'react'
import Topbar from '../components/Topbar'
import Sidebar from '../components/Sidebar'
import { useState } from 'react';
import { bookAppAPI } from '../../services/allAPI';
import { useNavigate } from 'react-router-dom';


function Book() {
  const [form, setForm] = useState({
    name: "",

    phone: "",
    date: "",
    doctor: "",
  });
  const today = new Date().toISOString().split("T")[0]

  const navigate = useNavigate()
  const [token, setToken] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, phone, date, doctor } = form
    if (name && phone && date && doctor) {

      const token = sessionStorage.getItem("token")
      const reqHeader = {
        'authorization': `Bearer ${token}`
      }
      try {
        const result = await bookAppAPI(form, reqHeader)
        console.log(result);
        if (result.status == 200) {
          alert(`${result.data.message} and token is ${result.data.token}`)
          navigate('/user-appointments')
        }
        if (result.isAxiosError) {
          const data = result.response?.data;

          const message =
            typeof data === "string"
              ? data
              : data?.message || "Error";

          alert(message);   // ✅ "Already Booked"
          return;
        }
      }
      catch (err) {
        console.log(err);



      }


    }
    else {
      alert('provide entire info')
    }

  };
  return (
    <>

      <Topbar />

      <div className="flex">
        <Sidebar role="patient" />

        <div className="flex-1 ml-64 bg-gray-100 min-h-screen mt-15">

          {/* content */}
          <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-96">
              <h2 className="text-xl font-bold mb-4">Book Appointment</h2>

              <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border mb-2" />
              <input name="phone" placeholder="Phone" onChange={handleChange} className="w-full p-2 border mb-2" />

              <input type="date" min={today}   name="date" onChange={handleChange} className="w-full p-2 border mb-2" />

              <select name="doctor" onChange={handleChange} className="w-full p-2 border mb-2">
                <option value="">Select Doctor</option>
                <option value="Dr. John">Dr. John (3PM - 5PM)</option>
                <option value="Dr. Smith">Dr. Smith (3PM - 5PM)</option>
              </select>

              <p className="text-sm text-gray-500 mb-2">
                Fixed Time: 3PM - 5PM | Token will be assigned
              </p>

              <button className="w-full bg-blue-500 text-white p-2 rounded">Book Now</button>

              {token && (
                <p className="mt-4 text-green-600 font-bold">
                  Your Token Number: {token}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>

    </>
  )
}

export default Book