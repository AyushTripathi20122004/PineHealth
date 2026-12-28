import { Link } from 'react-router-dom'
import { Mountain } from 'lucide-react'

export default function Footer() {
	return (
		<footer className="site-footer">
			<Link to="/" className="brand footer-brand">
				<span className="brand-mark">
					<Mountain size={21} />
				</span>
				<span>
					PINE <i>&</i> HEARTH
					<small>MASHOBRA · HIMACHAL</small>
				</span>
			</Link>
			<p>Come for the mountain air. Stay for the feeling.</p>
			<div className="footer-links">
				<Link to="/about">Our story</Link>
				<Link to="/cottages">Cottages</Link>
				<Link to="/bookings">Your stay</Link>
				<a to="https://instagram.com" aria-label="Instagram">
					Instagram
				</a>
			</div>
			<small className="copyright">
				© 2026 Pine & Hearth · Made for slow days in the hills
			</small>
		</footer>
	)
}
