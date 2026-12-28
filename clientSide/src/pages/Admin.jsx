
import { Link } from 'react-router-dom'
import {
    ArrowUpRight, CalendarDays, ClipboardList, House, Menu, Plus, ShieldCheck, MoreVertical, ArrowLeft
} from 'lucide-react'

import { money } from '../data/siteData'
import './Admin.css'
import AddCotagesForm from '../components/admin/AddCotagesForm'
import axios from 'axios'
import { useContext, useEffect, useState } from 'react'
import Cottages from './Cottages'
import AdminCottages from '../components/admin/AdminCottages'
import { AppContext } from '../context/AppContext'
import AdminSideBar from '../components/admin/adminSideBar'
import Orders from '../components/Order/Orders'

export default function Admin() {

    const [adminView, setAdminView] = useState('overview')
    const [openSideBar, SetSideBar] = useState('')

    // Backend data placeholders
    const [recentBookings, setRecentBookings] = useState([])
    const [TotalBookings, setTotalBookings] = useState([])
    const { cottages } = useContext(AppContext)

    const [addCottage, setAddCottage] = useState(false)
    const [greeting, setGreeting] = useState(null)

    // fetching recent booking from backend
    const handleRecentBooking = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/admin/recentBookings`, { withCredentials: true })
            const recentBookings = response.data.recentBookings
            console.log(recentBookings)
            setRecentBookings(recentBookings)
        } catch (error) {
            console.error('Failed to fetch recent bookings:', error)
        }
    }

    // fetching total booking from backend
    const handleTotalBooking = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/admin/bookings`, { withCredentials: true })
            const Bookings = response.data.bookings
            console.log(Bookings)
            setTotalBookings(Bookings)
        } catch (error) {
            console.error('Failed to fetch recent bookings:', error)
        }
    }

    useEffect(() => {
        handleRecentBooking()
        handleTotalBooking()

        const currentHour = new Date().getHours()
        if (currentHour < 12) {
            setGreeting('Good morning.')
        } else if (currentHour < 18) {
            setGreeting('Good afternoon.')
        } else {
            setGreeting('Good evening.')
        }
    }, [])

    return (
        <div className="admin-shell">

            {/* Sidebar */}

            <AdminSideBar
                setAdminView={setAdminView} adminView={adminView} openSideBar={openSideBar} SetSideBar={SetSideBar}
            />

            {/* Main Content */}

            <main className={`admin-main `}>

                <header className="admin-topbar">

                    <button onClick={() => { SetSideBar('open') }} className="admin-menu">
                        <Menu />
                    </button>

                    <div>
                        <small>PINE & HEARTH / OVERVIEW</small>
                        <h1>{greeting}</h1>
                    </div>

                    <span className="admin-top-profile">AD</span>
                </header>

                <div className={`admin-content ${adminView == 'overview' ? 'block' : 'hidden'}`}>

                    <div className="admin-preview-note">
                        <ShieldCheck size={15} />
                        Administration workspace
                    </div>

                    {/* Overview */}

                    <div className="admin-intro-row">
                        <div>
                            <small>PROPERTY AT A GLANCE</small>
                            <p>A quiet overview of how your stay business is doing.</p>
                        </div>

                        <button
                            onClick={() => {
                                setAddCottage((prev) => !prev)
                            }}
                            className="admin-primary">
                            {addCottage == true ? <> <ArrowLeft size={16} /> back </> : <> <Plus size={16} /> Add cottage </>}

                        </button>
                    </div>

                    {/* Statistics  below add cottage btn section*/}

                    <div className={` ${addCottage == false ? 'grid' : 'hidden'}`}>
                        <div className={`admin-stats`}>

                            <Stat
                                icon={ClipboardList}
                                label="Total bookings"
                                value="—"
                                note="Active reservations"
                            />

                            <Stat
                                icon={CalendarDays}
                                label="Confirmed stays"
                                value="—"
                                note="Across all cottages"
                            />

                            <Stat
                                icon={House}
                                label="Cottages listed"
                                value="—"
                                note="In your inventory"
                            />

                            <Stat
                                icon={CalendarDays}
                                label="Collected revenue"
                                value="—"
                                note="Paid bookings only"
                            />

                        </div>
                    </div>

                    {/* Recent Bookings */}

                    <section className={`admin-panel ${addCottage == false ? 'block' : 'hidden'}`}>

                        <div className="admin-panel-head">
                            <div>
                                <small>THE LATEST</small>
                                <h2>Recent booking orders</h2>
                            </div>

                            <button>
                                View all <ArrowUpRight size={15} />
                            </button>
                        </div>

                        <Orders bookings={recentBookings} />

                    </section>


                    {/* Add Cottage Form UI */}

                    <AddCotagesForm setAddCottage={setAddCottage} addCottage={addCottage} />

                    <footer className="admin-footer">
                        © 2026 PINE & HEARTH
                        <span>MADE FOR SLOWER MOUNTAIN DAYS</span>
                    </footer>

                </div>

                {/* all cottages */}
                <div className={`${adminView == 'cottages' ? 'block' : 'hidden'}`}>
                    <AdminCottages cottages={cottages} adminView={adminView} bookings={recentBookings} />
                </div>

                <div className={`admin-panel ${adminView == 'bookings' ? 'block' : 'hidden'}`}>
                    <div className="admin-panel-head">
                        <div>
                            <small>OVERVIEW</small>
                            <h2>Total Booking Orders</h2>
                        </div>

                        <button>
                            View all <ArrowUpRight size={15} />
                        </button>
                    </div>
                    <Orders cottages={cottages} bookings={TotalBookings} />
                </div>


            </main>


        </div>
    )
}


// Statistics UI

function Stat({ icon: Icon, label, value, note }) {
    return (
        <article className="admin-stat">
            <span><Icon size={18} /></span>
            <small>{label}</small>
            <strong>{value}</strong>
            <em>{note}</em>
        </article>
    )
}


// // Booking Table UI

// function Orders({  }) {
// }