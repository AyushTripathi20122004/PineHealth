import React, { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { LoaderCircle, MoreVertical } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Orders = ({ bookings}) => {
    const { cottages } = useContext(AppContext)
    const [openBookingMenu, setOpenBookingMenu] = useState(null)
    const [loadingBookingId, setLoadingBookingId] = useState(null)
    const navigate = useNavigate();

    const handleStatus = async (bookingId, newStatus) => {
        setLoadingBookingId(bookingId)
        try {
            const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/admin/booking/status`, {
                bookingId,
                status: newStatus
            }, { withCredentials: true });

            navigate(0)

        } catch (error) {
            console.error('Failed to update booking status:', error)
        } finally {
            setLoadingBookingId(null)
        }
    }

    return (
        <div className="admin-table-wrap">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ORDER</th>
                        <th>GUEST</th>
                        <th>COTTAGE & DATES</th>
                        <th>AMOUNT</th>
                        <th>PAYMENT</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {bookings.map((booking) => {

                        const cottage = cottages.find(
                            (c) => c._id === booking.cottageId
                        );

                        return (
                            <tr key={booking._id}>

                                <td>
                                    <b>#{booking?._id?.slice(-6).toUpperCase()}</b>
                                </td>

                                {/* Guest Details */}
                                <td>
                                    <b>{booking.guest}</b>
                                    <small>{booking.email}</small>
                                    <small>{booking.mobileNumber}</small>
                                </td>

                                {/* Cottage Details */}
                                <td>
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={cottage?.images[0]}
                                            alt={cottage?.name}
                                            className="h-12 w-14 rounded-lg object-cover"
                                        />

                                        <div>
                                            <b>{cottage?.name || 'Cottage'}</b>

                                            <small>
                                                {new Date(booking?.checkIn).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                                {' → '}
                                                {new Date(booking?.checkOut).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </small>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <b>₹{booking?.totalCharges?.toLocaleString('en-IN')}</b>
                                </td>

                                <td className={`${booking?.PaymentPayed ? 'text-green-500' : 'text-red-500'}`}>
                                    {booking?.PaymentPayed ? 'Paid' : 'Unpaid'}</td>

                                <td>
                                    <span className={` p-1 border-black/10 border ${booking?.status === 'pending'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : booking?.status === 'confirmed'
                                            ? 'bg-green-100 text-green-700'
                                            : booking?.status === 'rejected'
                                                ? 'bg-red-100 text-red-700'
                                                : booking?.status === 'complete'
                                                    ? 'bg-black text-white'
                                                    : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {booking?.status}
                                    </span>
                                </td>

                                <td>
                                    <div className="relative inline-block">
                                        <button
                                            type="button"
                                            className=""
                                            title="Booking actions"
                                            disabled={loadingBookingId === booking._id}
                                            onClick={() =>
                                                setOpenBookingMenu(
                                                    openBookingMenu === booking._id ? null : booking._id
                                                )
                                            }
                                        >
                                            {loadingBookingId === booking._id
                                                ? <LoaderCircle size={18} className="animate-spin" />
                                                : <MoreVertical size={18} />}
                                        </button>

                                        {openBookingMenu === booking._id && (
                                            <div className="absolute right-0 z-20 mt-1 flex min-w-32 flex-col rounded-md bg-white p-1 text-gray-700 shadow-lg border border-gray-200">

                                                <button
                                                    type="button"
                                                    className="rounded px-3 py-2 text-left text-xs hover:bg-green-50 hover:text-green-700"
                                                    onClick={() => {
                                                        setOpenBookingMenu(null);
                                                        handleStatus(booking._id, 'confirmed');
                                                    }}
                                                >
                                                    Confirmed
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded px-3 py-2 text-left text-xs hover:bg-blue-50 hover:text-blue-700"
                                                    onClick={() => {
                                                        setOpenBookingMenu(null);
                                                        handleStatus(booking._id, 'complete');
                                                    }}
                                                >
                                                    Complete
                                                </button>

                                                <button
                                                    type="button"
                                                    className="rounded px-3 py-2 text-left text-xs hover:bg-red-50 hover:text-red-700"
                                                    onClick={() => {
                                                        setOpenBookingMenu(null);
                                                        handleStatus(booking._id, 'rejected');
                                                    }}
                                                >
                                                    Rejected
                                                </button>

                                            </div>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default Orders
