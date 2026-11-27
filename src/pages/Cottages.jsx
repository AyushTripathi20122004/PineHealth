import { stays } from '../data/siteData'
import PageIntro from '../components/common/PageIntro'
import StayCard from '../components/common/StayCard'
import Callout from '../components/common/Callout'
import Footer from '../components/layout/Footer'

export default function Cottages() { return <><PageIntro overline="Find your hideaway" title={<>Cottages with a<br/><em>little more soul.</em></>} text="Each one is built from local timber, made for the mountain air, and designed to feel like yours from the moment you arrive."/><section className="listing section-pad"><div className="listing-meta"><span>04 DISTINCTIVE STAYS</span><span>ALL RATES INCLUDE BREAKFAST</span></div><div className="stay-grid stay-grid-all">{stays.map((stay, i) => <StayCard key={stay.slug} stay={stay} index={i}/>)}</div></section><Callout/><Footer/></> }
