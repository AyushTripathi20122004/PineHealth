
import PageIntro from '../components/common/PageIntro'
import StayCard from '../components/common/StayCard'
import Callout from '../components/common/Callout'
import Footer from '../components/layout/Footer'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function Cottages() {
  const {cottages} = useContext(AppContext)
  console.log('cottages',cottages)
  return (
    <div >
      <PageIntro
        overline="Find your hideaway"
        title={
          <>
            Cottages with a
            <br />
            <em>little more soul.</em>
          </>
        }
        text="Each one is built from local timber, made for the mountain air, and designed to feel like yours from the moment you arrive."
      />

      <section className="listing section-pad">
        <div className="listing-meta">
          <span>04 DISTINCTIVE STAYS</span>
          <span>ALL RATES INCLUDE BREAKFAST</span>
        </div>

        <div className="stay-grid stay-grid-all">
          {cottages?.map((stay, i) => (
            <StayCard key={stay.slug} stay={stay} index={i} />
          ))}
        </div>
      </section>

      <Callout />
      <Footer />
    </div>
  )
}
