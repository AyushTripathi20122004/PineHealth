import { Link, useSearchParams } from 'react-router-dom'
import { Check, ArrowRight, ArrowUpRight } from 'lucide-react'
import { stays, money } from '../data/siteData'
import Footer from '../components/layout/Footer'

export default function Confirmation() {
	const [params] = useSearchParams()
	const stay = stays.find((item) => item.slug === params.get('cottage')) || stays[0]
	const checkin = params.get('checkin')
	const checkout = params.get('checkout')

	const date = (value) =>
		value
			? new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', {
					day: 'numeric',
					month: 'short',
					year: 'numeric',
				})
			: 'Dates to be confirmed'

	return (
		<>
			<main className="confirmation section-pad">
				<div className="confirmation-mark">
					<Check size={30} />
				</div>
				<span className="eyebrow">
					<span /> A NOTE FROM PINE &amp; HEARTH
				</span>
				<h1>
					Well, this feels
					<br />
					<em>like the start.</em>
				</h1>
				<p className="confirmation-copy">
					Thanks, {params.get('name') || 'traveller'}. Your request for {stay.name} is all set in this
					preview. Our host would be in touch to confirm the details.
				</p>

				<div className="confirmation-card">
					<div
						className="confirmation-photo"
						style={{ backgroundImage: `url('${stay.image}')` }}
					/>
					<div className="confirmation-info">
						<span className="stay-type">YOUR STAY</span>
						<h2>{stay.name}</h2>
						<div className="confirmation-dates">
							<div>
								<span>ARRIVING</span>
								<strong>{date(checkin)}</strong>
								<small>From 2:00 pm</small>
							</div>
							<ArrowRight />
							<div>
								<span>HEADING HOME</span>
								<strong>{date(checkout)}</strong>
								<small>By 11:00 am</small>
							</div>
						</div>
						<div className="confirmation-meta">
							<span>{params.get('guests') || '2'} guests</span>
							<span>{params.get('email') || 'Your email'}</span>
							<span>
								Payment: {params.get('payment') === 'upi' ? 'UPI' : 'Card'} (not collected)
							</span>
						</div>
					</div>
				</div>

				<div className="confirmation-actions">
					<Link to="/bookings" className="button button-dark">
						Your stays <ArrowRight size={16} />
					</Link>
					<Link to="/" className="text-link">
						Back to the hills <ArrowUpRight size={16} />
					</Link>
				</div>
				<p className="prototype-note">
					Preview only: this request has not been saved and no booking or payment is confirmed.
				</p>
			</main>
			<Footer />
		</>
	)
}
