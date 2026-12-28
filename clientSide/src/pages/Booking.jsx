import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronDown, Check, ShieldCheck } from 'lucide-react'
import axios from 'axios'
import { stays, money } from '../data/siteData'
import Footer from '../components/layout/Footer'
import { AppContext } from '../context/AppContext'

export default function Booking() {
    const navigate = useNavigate()
    const { slug } = useParams()
    const { cottages } = useContext(AppContext)
    const cottage = cottages?.find(c => c._id === slug);
    console.log(cottage)
    const [submitted, setSubmitted] = useState(false)
    const today = new Date().toISOString().slice(0, 10)
    const [checkin, setCheckin] = useState('')
    const [checkout, setCheckout] = useState('')
    const [totalDays, setTotalDays] = useState(null)
    const [guests, setGuests] = useState('2')
    const [totalCharges,settotalCharges] = useState(cottage?.pricePerNight)

    useEffect(() => {
        if (checkin && checkout) {
            const startDate = new Date(checkin)
            const endDate = new Date(checkout)

            const difference = endDate - startDate // value in millisecond
            const days = difference / (1000 * 60 * 60 * 24)

            setTotalDays(days > 0 ? days : 0)
            settotalCharges(cottage?.pricePerNight *(days))

        } else {
            setTotalDays(0)
        }
    }, [checkin, checkout])

    const handleBooking = async (event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const bookingData = {
            ...Object.fromEntries(formData.entries()),
            cottageId: cottage._id,
            totalDays,
            totalCharges
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/user/booking`, bookingData,{withCredentials:true});
            console.log(response.data)
            navigate('/bookings')
            setSubmitted(true)
        } catch (error) {
            console.error('Booking request failed:', error)
        }
    }

    return (
        <>
            <div className="checkout-header">
                <Link to={`/cottage/${cottage?._id}`} className="back-link">
                    <ArrowLeft size={16} /> Back to {cottage?.name}
                </Link>
                <span className="eyebrow">
                    <span /> YOUR MOUNTAIN STAY
                </span>
                <h1>
                    Let the hills
                    <br />
                    <em>have you.</em>
                </h1>
                <p>Tell us a little about your stay. The rest is taken care of.</p>
            </div>

            <main className="checkout-layout">
                <form className="checkout-form" onSubmit={handleBooking}>
                    <div className="form-section">
                        <span className="form-step">01</span>
                        <div>
                            <h2>Your dates</h2>
                            <p>Pick the days you&apos;d like to disappear.</p>
                        </div>
                        <div className="date-fields">
                            <label>
                                Check in
                                <input
                                    name='checkIn'
                                    required
                                    type="date"
                                    min={today}
                                    value={checkin}
                                    onChange={(event) => setCheckin(event.target.value)}
                                />
                            </label>
                            <label>
                                Check out
                                <input
                                name='checkOut'
                                    required
                                    type="date"
                                    min={checkin || today}
                                    value={checkout}
                                    onChange={(event) => setCheckout(event.target.value)}
                                />
                            </label>
                        </div>
                        <label className="guests-field">
                            Guests
                            <select name='guests' value={guests} onChange={(event) => setGuests(event.target.value)}>
                                {Array.from({ length: cottage?.maxOccupancy }, (_, index) => (
                                    <option key={index} value={index + 1}>
                                        {index + 1} {index === 0 ? 'guest' : 'guests'}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown />
                        </label>
                    </div>

                    <div className="form-section">
                        <span className="form-step">02</span>
                        <div>
                            <h2>Your details</h2>
                            <p>So we know who to make the kettle for.</p>
                        </div>
                        <div className="date-fields">
                            <label>
                                Full name
                                <input name="fullName" required placeholder="Your name" autoComplete="name" />
                            </label>
                            <label>
                                Email address
                                <input
                                    name="email"
                                    required
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                />
                            </label>
                        </div>
                        <label className="phone-field">
                            Mobile number
                            <input
                                type="tel"
                                name="mobileNumber"
                                required
                                placeholder="+91 98765 43210"
                                autoComplete="tel"
                                pattern="[+0-9 ()-]{8,18}"
                            />
                        </label>
                        <label className="request-field">
                            A note for us <span>OPTIONAL</span>
                            <textarea name="specialRequest" placeholder="A birthday, a dietary note, or just hello..." rows={3} />
                        </label>
                    </div>

                    {/* payment section for next upgradation */}

                    {/* <div className="form-section payment-section">
						<span className="form-step">03</span>
						<div>
							<h2>Payment preference</h2>
							<p>Choose how you&apos;d like to settle your stay.</p>
						</div>
						<label className="payment-option">
							<input type="radio" name="payment" value="card" defaultChecked />
							<span className="radio-custom" />
							<span>
								<strong>Credit or debit card</strong>
								<small>Visa, Mastercard, RuPay</small>
							</span>
							<span className="payment-logos">VISA · MC</span>
						</label>
						<label className="payment-option">
							<input type="radio" name="payment" value="upi" />
							<span className="radio-custom" />
							<span>
								<strong>UPI</strong>
								<small>Google Pay, PhonePe, Paytm</small>
							</span>
							<span className="upi-logos">UPI</span>
						</label>
						<label className="payment-option">
							<input type="radio" name="payment" value="hotel" />
							<span className="radio-custom" />
							<span>
								<strong>Pay at the property</strong>
								<small>Settle your bill when you arrive</small>
							</span>
							<span className="upi-logos">ON ARRIVAL</span>
						</label>
						<p className="prototype-note">This is a booking preview. Payment is not collected here.</p>
					</div> */}

                    <button className="button button-dark submit-booking" type="submit">
                        {submitted ? 'Stay requested' : 'Request this stay'} <ArrowRight size={16} />
                    </button>
                </form>

                <aside className="checkout-summary">
                    <div className='border h-full'>
                        <img src={cottage?.images[1]} className='h-full w-full object-cover object-center' alt={cottage?.name} />
                    </div>
                    <span className="stay-type">YOUR COTTAGE</span>
                    <h2>{cottage?.name}</h2>
                    <p>
                        {/* {cottage?.type} */}· Up to {cottage?.maxOccupancy} guests
                    </p>
                    <div className="summary-line">
                        <span>{cottage?.pricePerNight}</span>
                        <span>Cottage price per night</span>
                    </div>
                    <div className="summary-line">
                        <span>Breakfast</span>
                        <span>Included</span>
                    </div>
                    <div className="summary-total">
                        <span>Total Stay Amount ({totalDays || 1} Nights)</span>
                        <strong>
                            ₹{(cottage?.pricePerNight * (totalDays || 1)).toLocaleString('en-IN')}
                        </strong>
                    </div>
                    <div className="summary-assurance">
                        <ShieldCheck /> No payment collected in this demo
                    </div>
                </aside>
            </main>
            <Footer />
        </>
    )
}
