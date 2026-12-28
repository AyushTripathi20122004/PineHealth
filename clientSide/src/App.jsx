import { Routes, Route, useParams, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Home from './pages/Home'
import About from './pages/About'
import Cottages from './pages/Cottages'
import Detail from './pages/Detail'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import Bookings from './pages/Bookings'
import Account from './pages/Account'
import SignIn from './pages/SignIn'
import Admin from './pages/Admin'
import SignUp from './pages/signUp'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import NotFound from './pages/NotFound'

export default function App() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  const { userDetails } = useContext(AppContext)
  return (
    <>
      {!isAdmin && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cottages" element={<Cottages />} />
        <Route path="/cottage/:slug" element={<DetailRoute />} />
        <Route path="/bookings/cottage/:slug" element={<DetailRoute />} />
        <Route path="/booking/:slug" element={<Booking />} />
        <Route path="/bookings/confirmation" element={<Confirmation />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/account" element={<Account />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        {userDetails?.role === 'admin' && (
          <Route path="/admin" element={<Admin />} />
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

function DetailRoute() {
  const { slug } = useParams()
  return <Detail slug={slug} />
}
