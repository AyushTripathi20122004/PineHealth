import { Link } from 'react-router-dom'
import { CalendarDays, ArrowRight } from 'lucide-react'
import PageIntro from '../components/common/PageIntro'
import Footer from '../components/layout/Footer'

export default function Bookings() { return <><PageIntro overline="Your time in the hills" title={<>A little space<br/>to <em>look forward to.</em></>} text="Find the details of your upcoming stay here. Your mountain moments, all in one place."/><section className="empty-bookings section-pad"><div className="empty-icon"><CalendarDays/></div><span className="eyebrow"><span/> YOUR STAYS</span><h2>Nothing on the calendar<br/><em>just yet.</em></h2><p>Your next favourite memory might be a few clicks away.</p><Link to="/cottages" className="button button-dark">Find your cottage <ArrowRight size={16}/></Link></section><Footer/></> }
