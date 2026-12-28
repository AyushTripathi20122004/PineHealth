import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ClipboardList, House, LayoutDashboard, SquareArrowRightExit, } from 'lucide-react'
import axios from 'axios'
import { AppContext } from '../../context/AppContext'

const AdminSideBar = ({ setAdminView, adminView, openSideBar, SetSideBar }) => {
    const navigate = useNavigate()
    const {setUserDetails} = useContext(AppContext)

    const handleLogout = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/auth/user/logout`, {}, { withCredentials: true })
            if (response.status === 200) {
                navigate("/")
                setUserDetails(null)
            }
        } catch (error) {
            console.error('Error logging out:', error)
        }
    }
    return (
        <aside onClick={() => { SetSideBar('') }} className={`admin-sidebar ${openSideBar == 'open' ? 'open' : ''} `}>

            <Link to="/" className="admin-brand">
                <span className="admin-mark"><House size={19} /></span>
                <span>
                    PINE <i>&</i> HEARTH
                    <small>ADMINISTRATION</small>
                </span>
            </Link>

            <div className="admin-workspace">
                <span className="admin-avatar">PH</span>
                <span>
                    <b>Property workspace</b>
                    <small>Mashobra · Himachal</small>
                </span>
            </div>

            <label className="admin-nav-label">WORKSPACE</label>

            <nav>
                <button onClick={() => { setAdminView('overview') }} className={`${adminView == 'overview' ? 'selected' : ''}`}>
                    <LayoutDashboard size={17} /> Overview
                </button>

                <button onClick={() => { setAdminView('bookings') }} className={`${adminView == 'bookings' ? 'selected' : ''}`}>
                    <ClipboardList size={17} /> Bookings
                </button>

                <button onClick={() => { setAdminView('cottages') }} className={`${adminView == 'cottages' ? 'selected' : ''}`}>
                    <House size={17} /> Cottages
                </button>
            </nav>

            <div className="admin-sidebar-bottom">
                <Link to="/">↙ Back to website</Link>

                <div>
                    <span className="admin-avatar">AD</span>
                    <span>
                        <b>Administrator</b>
                        <small>Property manager</small>
                    </span>

                </div>
                <div className="mt-8 flex items-center ">
                    <button onClick={() => { handleLogout() }} className="py-2 gap-2 text-sm px-5  border-1 hover:shadow-[0_8px_8px_rgba(0,0,0,0.1)]  rounded-full flex items-center justify-center transition-all duration-300 ">
                        Log Out
                        <SquareArrowRightExit size={16} />
                    </button>
                </div>
            </div>

        </aside>
    )
}

export default AdminSideBar
