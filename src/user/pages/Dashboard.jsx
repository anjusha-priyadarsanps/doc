import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { getbookingAPI } from '../../services/allAPI'

function Dashboard() {
   const [data, setData] = useState([])
   const todayDate = new Date()
    useEffect(() => {
      getAppointments()
    }, [])
  
   const getAppointments = async () => {
      const token = sessionStorage.getItem("token")
      const reqHeader = {
        'authorization': `Bearer ${token}`
      }
      try {
        const result = await getbookingAPI(reqHeader)
        console.log(result);
        setData(result?.data)
  
      }
      catch (err) {
        console.log(err);
  
      }
    }
  return (
   <>
        <Topbar />

        <div className="flex">
          <Sidebar role="patient" />
          
          <div className="flex-1 ml-64 bg-gray-100 min-h-screen mt-15">
    
            <div className="p-6 grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl shadow">
                <h2>Total Appointments</h2>
                <p className="text-2xl font-bold">{data?.length}</p>
              </div>
    
              <div className="bg-white p-4 rounded-xl shadow">
                <h2>Upcoming</h2>
                <p className="text-2xl font-bold">{ data.filter(
  item => new Date(item.date) >= todayDate
).length}</p>
              </div>
    
              <div className="bg-white p-4 rounded-xl shadow">
                <h2>Doctors Visited</h2>
                <p className="text-2xl font-bold">{ data.filter(
  item => new Date(item.date) < todayDate
).length}</p>
              </div>
            </div>
          </div>
        </div>
   </>
       

)
}

export default Dashboard