import React from 'react'
import Topbar from '../../user/components/Topbar'
import SideBar from '../components/SideBar'
import { admingetbookingAPI, deleteBookingAPI } from '../../services/allAPI'
import { useState } from 'react'
import { useEffect } from 'react'

function DocApp() {
  const [data, setData] = useState([])
  const [filters, setFilters] = useState({
    date: "",
    doctor: ""
  })
  useEffect(() => {
    getAppointments()
  }, [])
 
  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }
  const filteredData = data.filter((item) => {
    return (
      (filters.date ? item.date === filters.date : true) &&
      (filters.doctor ? item.doctor === filters.doctor : true)
    )
  })
  const getAppointments = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      'authorization': `Bearer ${token}`
    }
    try {
      const result = await admingetbookingAPI(reqHeader)
      console.log(result);
      setData(result?.data)

    }
    catch (err) {
      console.log(err);

    }
  }
    const handleDelete = async (id) => {
    const token = sessionStorage.getItem("token")
  
    const reqHeader = {
      authorization: `Bearer ${token}`
    }
  
    try {
      await deleteBookingAPI(id, reqHeader)
          // remove deleted item from UI instantly
  
      getAppointments()
  
  
    } catch (err) {
      console.log(err)
    }
  }
  return (
    <>

      <Topbar />

      <div className="flex">
        <SideBar />

        <div className="flex-1 ml-64 p-10 bg-gray-100 min-h-screen mt-15">
          <h2 className="text-xl font-bold mb-4">Appointments</h2>
          <div className="flex gap-4 mb-4">
            <input
              type="date"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              className="p-2 border rounded"
            />

            <select
              name="doctor"
              value={filters.doctor}
              onChange={handleFilterChange}
              className="p-2 border rounded"
            >
              <option value="">All Doctors</option>
              <option value="Dr. John">Dr. John</option>
              <option value="Dr. Smith">Dr. Smith</option>
            </select>

            <button
              onClick={() => setFilters({ date: "", doctor: "" })}
              className="bg-gray-300 px-3 rounded"
            >
              Reset
            </button>
          </div>
          <table className="w-full bg-white rounded-xl shadow">
            <thead className="bg-gray-200">
              <tr>
                <th>SL.No</th>
                <th className="p-3">Patient Name</th>
                <th>Phone</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Token</th>
                <th>Action</th>

              </tr>
            </thead>

            <tbody>
              {
                filteredData?.length > 0 ?
                  filteredData?.map((book, index) => (
                    <tr className="text-center border-t">
                      <td>{index + 1}</td>
                      <td className="p-3">{book?.name}</td>
                      <td>{book?.phone}</td>
                      <td>{book?.doctor}</td>
                       <td > {new Date(book?.date).toLocaleDateString('en-GB')}  </td>                   
                      <td>{book?.token}</td>
                      <td><button onClick={()=>handleDelete(book?._id)} className='text-red-700'>delete</button></td>

                    </tr>
                  ))
                  :
                  <p>No Bookings</p>
              }
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default DocApp