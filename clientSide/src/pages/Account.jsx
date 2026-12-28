import { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mountain, ArrowRight, ArrowUpRight, Mail, Pen, CalendarCheck, Heart, Settings, ChevronRight } from 'lucide-react'
import { slides } from '../data/siteData'
import Footer from '../components/layout/Footer'
import UserAccount from '../components/Account/UserAccount'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

export default function Account() {
    const location = useLocation()

    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userDetails, setUserDetails] = useState(null)


    const [Totalbookings, setBookings] = useState([])

    const handleGetBooking = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/user/getUserBookings`, { withCredentials: true })
            const data = response.data.bookings
            console.log(data)
            setBookings(data)
        } catch (error) {
            console.error('Failed to fetch bookings:', error)
        }
    }


    useEffect(() => {

        const handleLogin = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_SERVER_URL}/api/auth/user/details`,
                    { withCredentials: true }
                )
                setIsLoggedIn(true)
                setUserDetails(response.data)

            } catch (error) {
                setIsLoggedIn(false)
                setUserDetails(null)
                console.error('Error fetching user details:', error)
            }
        }

        handleLogin()
        handleGetBooking()

    }, [location.pathname == '/account'])

    return <>
        <main className="account-page">
            <div className="account-decoration" style={{ backgroundImage: `url('${slides[0].image}')` }} />

            <section className={` ${isLoggedIn ? 'hidden' : 'account-card'}`}>
                <Link to="/" className="brand account-brand">
                    <span className="brand-mark"><Mountain size={21} /></span>
                    <span>PINE <i>&</i> HEARTH<small>MASHOBRA · HIMACHAL</small></span>
                </Link>

                <span className="eyebrow">
                    YOUR LITTLE CORNER
                </span>
                <h1>Make yourself<br /><em>at home.</em></h1>
                <p>Sign in to keep your mountain moments close.</p>

                <Link to="/signup" className="button button-dark account-cta">
                    Sign in or create account
                    <ArrowRight size={16}
                    />
                </Link>

                <div className="account-links">
                    <Link to="/bookings">View your stays <ArrowUpRight size={15} /></Link>
                    <Link to="/cottages">Explore cottages <ArrowUpRight size={15} /></Link>
                </div>
                <div className="auth-note">Account sign-in requires an authentication connection. This preview does not create accounts.
                </div>
            </section>

            <UserAccount Totalbookings={Totalbookings} userDetails={userDetails} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

        </main>
        <Footer />
    </>
}
