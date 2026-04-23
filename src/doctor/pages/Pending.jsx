import React from 'react'
import Topbar from '../../user/components/Topbar'
import SideBar from '../components/SideBar'
function Pending() {
    return (
        <>
            <Topbar />

            <div className="flex">
                <Sidebar role="doctor" />

                <div className="flex-1 ml-64 bg-gray-100 min-h-screen">

                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">Pending Appointments</h2>

                        <div className="bg-white rounded-xl shadow overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gray-200">
                                    <tr>
                                        <th className="p-3 text-left">Patient</th>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr className="border-t text-center">
                                        <td className="p-3">Rahul</td>
                                        <td>2026-04-22</td>
                                        <td>10:00 AM</td>
                                        <td>Fever</td>

                                        <td>
                                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                                                Pending
                                            </span>
                                        </td>

                                        <td className="space-x-2">
                                            <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                                Accept
                                            </button>

                                            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                                                Reject
                                            </button>
                                        </td>
                                    </tr>

                                    <tr className="border-t text-center">
                                        <td className="p-3">Anjali</td>
                                        <td>2026-04-23</td>
                                        <td>12:30 PM</td>
                                        <td>Checkup</td>

                                        <td>
                                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                                                Pending
                                            </span>
                                        </td>

                                        <td className="space-x-2">
                                            <button className="bg-green-500 text-white px-3 py-1 rounded">
                                                Accept
                                            </button>

                                            <button className="bg-red-500 text-white px-3 py-1 rounded">
                                                Reject
                                            </button>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Pending