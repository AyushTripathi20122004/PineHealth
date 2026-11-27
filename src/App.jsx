import { Routes, Route, useParams } from 'react-router-dom'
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

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cottages" element={<Cottages />} />
        <Route path="/cottages/:slug" element={<DetailRoute />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/bookings/confirmation" element={<Confirmation />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/account" element={<Account />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignIn signup />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}

function DetailRoute() {
  const { slug } = useParams()
  return <Detail slug={slug} />
}
