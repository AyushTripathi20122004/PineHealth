import { slides } from '../../data/siteData'

export default function PageIntro({ overline, title, text }) {
  return (
    <section className="page-intro">
      <div className="page-intro-copy">
        <span className="eyebrow">
          <span />
          {overline}
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <div
        className="page-intro-image"
        style={{ backgroundImage: `url('${slides[1].image}')` }}
      />
    </section>
  );
}

