import React from 'react'
import Topbar from '../components/Topbar'
import Sidebar from '../components/Sidebar'
import { deleteBookingAPI, getbookingAPI } from '../../services/allAPI'
import { useEffect } from 'react'
import { useState } from 'react'
function Appointments() {
  const [data, setData] = useState([])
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
  const handleDelete = async (id) => {
    const token = sessionStorage.getItem("token")

    const reqHeader = {
      authorization: `Bearer ${token}`
    }

    try {
      await deleteBookingAPI(id, reqHeader)
      // remove deleted item from UI instantly

      getAppointments()

      // setData(data.filter(item => item._id !== id))

    } catch (err) {
      console.log(err)
    }
  }
  return (
    <>
      <Topbar />

      <div className="flex">
        <Sidebar role="patient" />

        <div className="flex-1 ml-64 bg-gray-100 min-h-screen mt-15">

          {/* content */}
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">My Appointments</h2>

            <table className="w-full bg-white rounded-xl shadow">
              <thead className="bg-gray-200">
                <tr>
                  <th>Sl.No</th>
                  <th className="p-3">Doctor</th>
                  <th>Date</th>
                  <th>Token</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {
                  data?.length > 0 ?
                    data.map((book, index) => (
                      <tr key={book._id}>
                        <td className='text-center'>{index + 1}</td>
                        <td className='text-center'>{book?.doctor}</td>
                       <td className='text-center'> {new Date(book?.date).toLocaleDateString('en-GB')}  </td>                      <td className='text-center'>{book?.token}</td>
                        <td className='text-center'>
                          <button className='text-red-300' onClick={() => handleDelete(book?._id)}>delete</button>
                        </td>

                      </tr>
                    ))
                    :
                    <p className='my-5 text-center text-red-500'>No Booking Found!</p>
                }
              </tbody>
            </table>
          </div>

        </div>
      </div>

    </>
  )
}

export default Appointments