import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Callout() {
  return (
    <section className="callout">
      <div>
        <span className="eyebrow">
          <span /> Your mountain moment is waiting
        </span>
        <h2>
          Come find your
          <br />
          <em>slower side.</em>
        </h2>
      </div>
      <Link to="/cottages" className="button button-dark">
        Browse the cottages <ArrowRight size={16} />
      </Link>
    </section>
  )
}
