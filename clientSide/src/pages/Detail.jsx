import { Link } from 'react-router-dom'
import {
    ArrowLeft,
    ArrowRight,
    Star,
    Users,
    CalendarDays,
    ShieldCheck,
    Check,
    Mountain,
} from 'lucide-react'
import { stays, slides, money } from '../data/siteData'
import StayCard from '../components/common/StayCard'
import SectionHeading from '../components/common/SectionHeading'
import Footer from '../components/layout/Footer'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function Detail({ slug }) {
    const { cottages } = useContext(AppContext)

    const stay = cottages?.find(s => s._id == slug)
    console.log(stay)

    return (
        <>
            <section className="detail-top">
                <Link to="/cottages" className="back-link">
                    <ArrowLeft size={16} /> All cottages
                </Link>
                <div className="detail-heading">
                    <div>
                        <span className="eyebrow">
                            <span />
                            · Mashobra
                        </span>
                        <h1>{stay?.name}</h1>
                    </div>
                    <div className="detail-rating">
                        <Star size={15} fill="currentColor" /> 4.98{' '}
                        <span>· 32 guest notes</span>
                    </div>
                </div>
                <Swiper
                    className="w-full overflow-hidden"
                    spaceBetween={16}
                    slidesPerView={2.15}
                    loop
                    grabCursor
                    breakpoints={{
                        640: { slidesPerView: 2.15 },
                        1024: { slidesPerView: 3.15 },
                    }}
                >
                    {stay?.images?.map((elem, idx) => (
                        <SwiperSlide
                            key={idx}
                            className="h-full overflow-hidden  rounded-xl bg-gray-100"
                        >
                            <img
                                className="w-full h-[30rem] object-center object-cover transition-transform duration-700 hover:scale-105"
                                src={elem}
                                alt={`${stay.name} gallery image ${idx + 1}`}
                                loading="lazy"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            <section className="detail-body section-pad">
                <div className="detail-description">
                    <span className="eyebrow">
                        <span /> The details
                    </span>
                    <h2>
                        Come in.
                        <br />
                        <em>Make yourself at home.</em>
                    </h2>
                    <p>
                        {stay?.discription} Wake to the birds, take breakfast at your own
                        pace, and let the evening find you by the fire.
                    </p>
                    <div className="amenities">
                        <span>
                            <Users /> Up to {stay?.maxOccupancy} guests
                        </span>
                        <span>
                            <CalendarDays /> Daily breakfast
                        </span>
                        <span>
                            <ShieldCheck /> Thoughtfully hosted
                        </span>
                        <span>
                            <Mountain /> Mountain views
                        </span>
                    </div>
                </div>
                <aside className="booking-card">
                    <span className="stay-type">YOUR MOUNTAIN STAY</span>
                    <div className="booking-price">
                        <strong>{stay?.pricePerNight}</strong>
                        <span>/ night</span>
                    </div>
                    <div className="booking-includes">
                        <Check /> Breakfast for every guest
                    </div>
                    <div className="booking-includes">
                        <Check /> Flexible check-in from 2 pm
                    </div>
                    {
                        stay?.isAlreadyBooked ? (
                            <button
                                disabled
                                className="button button-dark booking-cta opacity-60 cursor-not-allowed"
                            >
                                Cottage Already Booked
                            </button>
                        ) : (
                            <Link
                                to={`/booking/${stay?._id}`}
                                className="button button-dark booking-cta"
                            >
                                Book this cottage
                                <ArrowRight size={16} />
                            </Link>
                        )
                    }
                    <p>Good things start with a date.</p>
                </aside>
            </section>

            <section className="stay-section section-pad">
                <SectionHeading
                    overline="A few more to love"
                    title="Find your kind of quiet."
                />
                <div className="stay-grid mt-4">
                    {cottages?.filter(s => s._id !== stay._id)
                        .slice(0, 3)
                        .map((s, i) => (
                            <StayCard stay={s} index={i} key={s.slug} />
                        ))}
                </div>
            </section>
            <Footer />
        </>
    )
}
