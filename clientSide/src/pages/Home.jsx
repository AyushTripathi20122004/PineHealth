import { useContext, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import {  ArrowDown,ArrowRight,ArrowUpRight,Compass,Mountain,Sparkles,Trees,} from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

import {  slides } from '../data/siteData'
import SectionHeading from '../components/common/SectionHeading'
import StayCard from '../components/common/StayCard'
import Callout from '../components/common/Callout'
import Footer from '../components/layout/Footer'
import { AppContext } from '../context/AppContext'

export default function Home() {

  const {cottages} = useContext(AppContext)

  const titleRef = useRef(null)

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: 0.15 },
      )
    }
  }, [])

  return (
    <>
       {/* intro  images changes code */}
      <section className="hero">

        <Swiper
          className="hero-swiper"
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSlideChange={(swiper) => {
            swiper.pagination.bullets.forEach((bullet, index) => {
              bullet.classList.toggle(
                'is-complete',
                swiper.realIndex !== 0 && index < swiper.realIndex,
              )
            })
          }}
          speed={1000}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.title}>
              <div
                className="hero-image"
                style={{ backgroundImage: `url('${slide.image}')` }}
              />

              <div className="hero-content">
                <span className="hero-kicker">
                  <span /> {slide.kicker}
                </span>
                <h1 ref={index === 0 ? titleRef : undefined}>{slide.title}</h1>
                <p>
                  <Compass size={15} />
                  {slide.location}
                </p>
                <Link to="/cottages" className="button button-cream">
                  Find your cottage <ArrowRight size={16} />
                </Link>
              </div>

              <div className="hero-caption">
                <span>01 — 04</span>
                <span>Curated stays in the Himalayas</span>
              </div>
              
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </div>

      </section>

        
      <section className="intro section-pad">
        <div className="intro-spotlight">
          <div className="intro-spotlight-top">
            <span className="eyebrow">
              <span /> A hideaway above Shimla
            </span>
            <span className="intro-coordinate">31°06&apos; N · 77°11&apos; E</span>
          </div>

          <div className="intro-spotlight-body">
            <span className="intro-kicker">THE PINE &amp; HEARTH WAY</span>
            <h2>
              Trade the <em>noise</em>
              <br />
              for a softer pace.
            </h2>
            <p>
              At Pine &amp; Hearth, the days stretch out a little longer. Find a
              hand-built wooden cottage tucked into Mashobra&apos;s quiet hills,
              where the only plans are the ones you make slowly.
            </p>
            <Link to="/about" className="text-link">
              A little about us <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="intro-orbit orbit-one">01</div>
          <div className="intro-orbit orbit-two">QUIET · KIND · LOCAL</div>
        </div>

        <div className="intro-visual">
          <img
            src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1400&q=85"
            alt="Quiet hillside cabin surrounded by mountain trees"
            loading="lazy"
          />
          <div className="intro-visual-caption">
            <span>THE HILLS, JUST AS THEY ARE</span>
            <span>
              <Mountain size={14} /> 7,200 FT
            </span>
          </div>
          <div className="intro-image-note">
            <Trees size={16} />
            <span>
              Arrive
              <br />
              <em>unhurried.</em>
            </span>
          </div>
        </div>
      </section>



      {/* cottages cards start here */}

      <section className="stay-section section-pad">
        <div className="section-top">
          <SectionHeading
            overline="Stay a little"
            title="A cabin for every kind of quiet."
            body="Small hideaways, thoughtful details, and plenty of room to breathe."
          />
          <Link className="text-link all-stays" to="/cottages">
            Explore all cottages <ArrowRight size={16} />
          </Link>
        </div>

        <Swiper
          className="stay-grid stay-slider"
          spaceBetween={23}
          slidesPerView={1.12}
          grabCursor
          breakpoints={{
            651: { slidesPerView: 2.15 },
            901: { slidesPerView: 3.15 },
          }}
          aria-label="Featured cottages"
        >
          {cottages?.slice(0, 4).map((stay, i) => (
            <SwiperSlide key={stay.slug}>
              <StayCard stay={stay} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* quote band */}
      <section className="quote-band">
        <div className="quote-inner">
          <span className="eyebrow">
            <span /> The Pine &amp; Hearth feeling
          </span>
          <p>“The kind of place that makes you forget to check your phone.”</p>
          <span className="quote-by">
            A NOTE FROM THE GUESTBOOK <span>·</span> MARCH 2026
          </span>
        </div>
        <div
          className="quote-photo"
          style={{ backgroundImage: `url('${slides[2].image}')` }}
        />
      </section>

      {/* experience section */}
      <section className="experience section-pad">
        <div className="experience-copy">
          <SectionHeading
            overline="Make room for nothing"
            title="Good days, made of little things."
            body="A slow breakfast. A trail through cedar. The fire crackling just after sunset. You don’t have to do a thing here — but there’s plenty if you want to."
          />
          <Link to="/about" className="text-link">
            Get to know the hills <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="experience-tiles">
          <div>
            <Trees />
            <span>Walk among old cedars</span>
          </div>
          <div>
            <Sparkles />
            <span>Evenings by the fire</span>
          </div>
          <div>
            <Mountain />
            <span>Views that go on forever</span>
          </div>
        </div>
      </section>

      {/* film section */}
      <section
        className="experience-film"
        aria-label="Aerial view of cottages and the valley"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={slides[2].image}
          aria-label="Aerial video of mountain cottages and a misty valley"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-mountain-village-1570/1080p.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="film-overlay">
          <span className="eyebrow">
            <span /> A little farther out
          </span>
          <span>THE VALLEY, UNFOLDING</span>
        </div>
      </section>

      {/* callout and footer */}
      <Callout />
      <Footer />
    </>
  )
}
