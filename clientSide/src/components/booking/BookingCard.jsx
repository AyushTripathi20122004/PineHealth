import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import { ArrowUpRight, CalendarDays, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingCard = ({ booking, key }) => {
    const { cottages } = useContext(AppContext)

    const cottage = cottages.find(c => c._id === booking.cottageId);

    return (
        <div key={key} className="group flex flex-col sm:flex-row overflow-hidden rounded-xl border border-[#e9e3dc] bg-white shadow-sm transition-all duration-300 hover:shadow-lg">

            {/* Cottage Image */}
            <div className="relative h-28 sm:h-auto sm:w-[28%] shrink-0 overflow-hidden">
                <Link to={`cottage/${cottage?._id}`}><img
                    src={cottage?.images?.[0]}
                    alt={cottage?.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                /></Link>

                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase  tracking-widest text-[#762100]  ">
                    Pine <div className='brand'><i>&</i></div> Hearth
                </span>
            </div>

            {/* Booking Details */}
            <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">

                <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a18b77]">
                                Your Reservation
                            </p>

                            <h2 className="text-base font-semibold text-[#30251e] sm:text-lg">
                                {cottage?.name || 'Cottage'}
                            </h2>
                        </div>

                        <span className={`rounded-full px-3 py-1 text-[9px] font-semibold capitalize
                                ${booking?.status === 'pending'
                                ? 'bg-amber-50 text-amber-700'
                                : booking?.status === 'confirmed'
                                    ? 'bg-green-50 text-green-700'
                                    : booking?.status === 'complete'
                                        ? 'bg-black text-white'
                                        : booking?.status === 'rejected'
                                            ? 'bg-red-50 text-red-700'
                                            : 'bg-gray-50 text-gray-700'
                            }`}
                        >
                            {booking?.status}
                        </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4">

                        <div>
                            <p className="text-[10px] text-gray-400">Check-in</p>
                            <p className="mt-0.5 text-xs font-medium text-[#30251e]">
                                {new Date(booking?.checkIn).toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric'
                                })}
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] text-gray-400">Check-out</p>
                            <p className="mt-0.5 text-xs font-medium text-[#30251e]">
                                {new Date(booking?.checkOut).toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric'
                                })}
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] text-gray-400">Guests</p>
                            <p className="mt-0.5 text-xs font-medium text-[#30251e]">
                                {booking?.guests} Guests
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] text-gray-400">Booking ID</p>
                            <p className="mt-0.5 text-xs font-medium text-[#30251e]">
                                #{booking?._id?.slice(-6).toUpperCase()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-end gap-3 border-t border-[#eee9e3] pt-3">
                    <div>
                        <p className="text-[10px] text-gray-400">Total amount</p>
                        <p className="text-base font-semibold text-[#762100]">
                            ₹{booking?.totalCharges?.toLocaleString('en-IN')}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default BookingCard
