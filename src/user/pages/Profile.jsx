import React from 'react'
import Topbar from '../components/Topbar'
import Sidebar from '../components/Sidebar'
import { updateProfileAPI } from '../../services/allAPI'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile() {
       const [form, setForm] = useState({
        username: "",
        password: ""
      });
    const navigate=useNavigate()
      const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
      };
       const handleUpdate = async (e) => {
        e.preventDefault();
    
        const token = sessionStorage.getItem("token");
    
        const reqHeader = {
          authorization: `Bearer ${token}`
        };
    
        try {
          const result = await updateProfileAPI(form, reqHeader);
    
          // ⚠️ because of your commonAPI (returns error), handle both
          if (result?.response) {
            const msg =
              result.response.data.message || result.response.data;
            alert(msg);
          } else {
            alert("Profile updated successfully");
            navigate('/login')
          }
    
        } catch (err) {
          alert("Something went wrong");
        }
      };
    return (
        <>
            <Topbar />

            <div className="flex">
                <Sidebar role="patient" />

                <div className="flex-1 ml-64 bg-gray-100 min-h-screen mt-15">

               
                    {/* contents */}
                    <div className="flex justify-center items-center min-h-screen bg-gray-100">
                        <form onSubmit={handleUpdate} className="bg-white p-6 rounded shadow w-80">
                            <h2 className="text-lg font-bold mb-4">Update Profile</h2>

                            <input
                                type="text"
                                name="username"
                                placeholder="New Username"
                                onChange={handleChange}
                                className="w-full p-2 border mb-3"
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="New Password"
                                onChange={handleChange}
                                className="w-full p-2 border mb-3"
                            />

                            <button className="w-full bg-blue-500 text-white p-2 rounded">
                                Update
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Profile