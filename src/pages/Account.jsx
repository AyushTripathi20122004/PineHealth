import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mountain, ArrowRight, ArrowUpRight } from 'lucide-react'
import { slides } from '../data/siteData'
import Footer from '../components/layout/Footer'

export default function Account() { const [notice,setNotice]=useState(''); return <><main className="account-page"><div className="account-decoration" style={{backgroundImage:`url('${slides[0].image}')`}}/><section className="account-card"><Link to="/" className="brand account-brand"><span className="brand-mark"><Mountain size={21}/></span><span>PINE <i>&</i> HEARTH<small>MASHOBRA · HIMACHAL</small></span></Link><span className="eyebrow"><span/> YOUR LITTLE CORNER</span><h1>Make yourself<br/><em>at home.</em></h1><p>Sign in to keep your mountain moments close.</p><Link to="/signin" className="button button-dark account-cta">Sign in or create account <ArrowRight size={16}/></Link><div className="account-links"><Link to="/bookings">View your stays <ArrowUpRight size={15}/></Link><Link to="/cottages">Explore cottages <ArrowUpRight size={15}/></Link></div><div className="auth-note">Account sign-in requires an authentication connection. This preview does not create accounts.</div></section></main><Footer/></> }
