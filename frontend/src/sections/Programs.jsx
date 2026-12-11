import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { programs } from '../data/content.js'
import './Programs.css'

export default function Programs() {
  return (
    <section id="programs" className="section section-light programs">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Training Programs</p>
          <h2 className="section-title">FIND YOUR<br /><span className="accent-text">FITNESS PATH</span></h2>
          <p className="section-subtitle">
            From strength to flexibility, we offer programs for every goal and every level.
          </p>
        </Reveal>
        <div className="programs-grid">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 100}>
              <div className="program-card">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="program-overlay">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Link to="/register" className="program-link">
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
