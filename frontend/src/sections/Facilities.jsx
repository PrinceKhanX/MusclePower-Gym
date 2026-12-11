import { Dumbbell, HeartPulse, Zap, Snowflake, Users, ShowerHead } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { facilities } from '../data/content.js'
import './Facilities.css'

const icons = { Dumbbell, HeartPulse, Zap, Snowflake, Users, ShowerHead }

export default function Facilities() {
  return (
    <section id="facilities" className="section facilities">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Facilities</p>
          <h2 className="section-title">WORLD-CLASS<br /><span className="accent-text">AMENITIES</span></h2>
          <p className="section-subtitle">
            Everything you need to train hard and recover smarter — all under one roof.
          </p>
        </Reveal>
        <div className="facilities-grid">
          {facilities.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <Reveal key={f.title} delay={(i % 3) * 100}>
                <div className="facility-card">
                  <div className="facility-icon"><Icon size={28} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
