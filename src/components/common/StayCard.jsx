import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { money } from '../../data/siteData'

export default function StayCard({ stay, index = 0 }) { return <Link to={`/cottages/${stay.slug}`} className={`stay-card stay-card-${index}`}><div className="stay-photo"><img className="stay-image stay-image-primary" src={stay.image} alt={`${stay.name}, a wooden cottage in the Himachal hills`} loading="lazy"/><img className="stay-image stay-image-hover" src={stay.image2} alt="" aria-hidden="true" loading="lazy"/><span className="stay-tag">{stay.tag}</span><span className="stay-arrow"><ArrowUpRight size={19}/></span></div><div className="stay-info"><div><span className="stay-type">{stay.type} · up to {stay.guests} guests</span><h3>{stay.name}</h3></div><div className="stay-price"><strong>{money(stay.price)}</strong><span>/ night</span></div></div></Link> }
