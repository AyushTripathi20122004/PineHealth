import { Link } from 'react-router-dom'
import { ArrowUpRight, Star } from 'lucide-react'
import { money } from '../../data/siteData'

export default function StayCard({ stay, index = 0 }) {
	return (
		<Link
			to={`/cottage/${stay._id}`}
			className={`stay-card stay-card-${index}`}
		>
			<div className="stay-photo">
				<img
					className="stay-image stay-image-primary"
					src={stay.images[0]}
					alt={`${stay.name}, a wooden cottage in the Himachal hills`}
					loading="lazy"
				/>
				<img
					className="stay-image stay-image-hover"
					src={stay.images[1]}
					alt=""
					aria-hidden="true"
					loading="lazy"
				/>
				{/* rating */}
				<span className="stay-tag">
					<Star size={8} color='yellow' fill='yellow' />
					<Star size={8} color='yellow' fill='yellow' />
					<Star size={8} color='yellow' fill='yellow' />
					<Star size={8} color='yellow' fill='yellow' />
				</span>

				<span className="stay-arrow">
					<ArrowUpRight size={19} />
				</span>
			</div>
			<div className="stay-info">
				<div>
					<span className="stay-type">
						{ } · up to {stay.maxOccupancy} guests
					</span>
					<h3>{stay.name}</h3>
				</div>
				<div className="stay-price">
					<strong>{stay.pricePerNight}</strong>
					<span>/ night</span>
				</div>
			</div>
		</Link>
	)
}
