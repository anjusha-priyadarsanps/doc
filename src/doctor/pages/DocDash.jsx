import React from 'react'
import Topbar from '../../user/components/Topbar'
import SideBar from '../components/SideBar'
import { useState } from 'react';
import { useEffect } from 'react';
import { admingetbookingAPI, getUserAPI } from '../../services/allAPI';

function DocDash() {
  const [todayCount, setCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [userCount,setUserCount]=useState(0)

  useEffect(() => {
    getAppointments()
    getUser()
  }, [])
  const getAppointments = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      'authorization': `Bearer ${token}`
    }
    try {
      const result = await admingetbookingAPI(reqHeader)
      console.log(result);
      const today = new Date().toISOString().split("T")[0];
      const todaysBookings = result?.data.filter(item => item.date === today);
      setCount(todaysBookings.length);
      setTotalCount(result?.data?.length)

    }
    catch (err) {
      console.log(err);

    }
  }

  const getUser =async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      'authorization': `Bearer ${token}`
    }
    try {
      const result = await getUserAPI(reqHeader)
      console.log(result);
      
      setUserCount(result?.data?.length)
    }
    catch (err) {
      console.log(err);

    }
  }
  return (
    <>
      <Topbar />

      <div className="flex">
        <SideBar />

        <div className="flex-1 ml-64 bg-gray-100 min-h-screen mt-15">

          <div className="p-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <h2>Today's Patients</h2>
              <p className="text-2xl font-bold">{todayCount}</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <h2>Total Appointments</h2>
              <p className="text-2xl font-bold">{totalCount}</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <h2>Total User</h2>
              <p className="text-2xl font-bold">{userCount}</p>
            </div>
          </div>
        </div>
      </div></>
  )
}

export default DocDash