import { Trees, Heart, Sparkles } from 'lucide-react'
import PageIntro from '../components/common/PageIntro'
import SectionHeading from '../components/common/SectionHeading'
import Callout from '../components/common/Callout'
import Footer from '../components/layout/Footer'
import { slides } from '../data/siteData'

export default function About() {
    return <>
        <PageIntro overline="Our story" title={<>A little pocket<br />of <em>the Himalayas.</em></>} text="We made Pine & Hearth for the moments we wanted more of: warm wood, mountain air, and nowhere in particular to be." />
        <section className="about-story section-pad">
            <div className="about-image">
                <img src={slides[0].image} alt="A wooden cottage resting among tall pine trees" />
            </div>
            <div className="about-copy">
                <span className="eyebrow"><span />
                    Rooted in Mashobra</span>
                <h2>Built with care.<br /><em>Kept simple.</em></h2>
                <p>Just beyond Shimla, where the road winds through cedar and apple orchards, we found a place that felt like an exhale. We built a few small cottages here using local wood, familiar hands, and a lot of respect for the landscape.</p>
                <p>There is no grand itinerary. Just good food, kind people, mountain weather, and the space to hear yourself think.</p>
                <div className="about-stats">
                    <div><strong>7,200</strong><span>feet above the rush</span></div>
                    <div><strong>4</strong><span>one-of-a-kind cabins</span></div><div><strong>1</strong>
                        <span>very good reason to stay</span>
                    </div>
                </div>
            </div>
        </section>
        <section className="values-section section-pad">
            <SectionHeading overline="The way we see it" title="A stay that belongs here." />
            <div className="value-grid">
                <div>
                    <span>01</span><Trees />
                    <h3>Of the mountains</h3>
                    <p>Local materials, local makers, and a light footprint on the hillside we call home.</p>
                </div>
                <div>
                    <span>02</span>
                    <Heart />
                    <h3>Made with feeling</h3>
                    <p>Little details that make you feel looked after, without getting in the way.</p>
                </div>
                <div>
                    <span>03</span>
                    <Sparkles />
                    <h3>Room to be</h3>
                    <p>No packed schedules. No pressure. Just the kind of quiet you came looking for.</p>
                </div>
            </div>
        </section>
        <Callout />
        <Footer />
    </>
}
