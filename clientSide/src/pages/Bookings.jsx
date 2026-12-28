import { Link } from 'react-router-dom'
import { CalendarDays, ArrowRight } from 'lucide-react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import PageIntro from '../components/common/PageIntro'
import Footer from '../components/layout/Footer'
import BookingCard from '../components/booking/BookingCard'

export default function Bookings() {
	const [Totalbookings, setBookings] = useState([])
	const [loading, setLoading] = useState(true)

	const handleGetBooking = async () => {
		try {
			const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/user/getUserBookings`, { withCredentials: true })
			const data = response.data.bookings
			console.log(data)
			setBookings(data)
		} catch (error) {
			console.error('Failed to fetch bookings:', error)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		handleGetBooking()
	}, [])

	return (
		<>
			<PageIntro
				overline="Your time in the hills"
				title={
					<>
						A little space
						<br />
						to <em>look forward to.</em>
					</>
				}
				text="Find the details of your upcoming stay here. Your mountain moments, all in one place."
			/>




			<section className="empty-bookings section-pad">
				{loading ? (
					<p>Loading your stays...</p>
				) : Totalbookings.length > 0 ? (
					<>
						<span className="eyebrow"><span /> YOUR STAYS</span>
						<h2>Your upcoming stays</h2>
						<div className='flex flex-col gap-3 mt-4'>
							{
								Totalbookings.map((booking, index) => (
									< BookingCard booking={booking}   key={booking._id} />
								))
							}
						</div>
					</>
				) : (
					<>
						<div className="empty-icon">
							<CalendarDays />
						</div>
						<span className="eyebrow">
							<span /> YOUR STAYS
						</span>
						<h2>
							Nothing on the calendar
							<br />
							<em>just yet.</em>
						</h2>
						<p>Your next favourite memory might be a few clicks away.</p>
						<Link to="/cottages" className="button button-dark">
							Find your cottage <ArrowRight size={16} />
						</Link>
					</>
				)}
			</section>
			<Footer />
		</>
	)
}
