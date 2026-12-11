import Reveal from '../components/Reveal.jsx'
import { trainers } from '../data/content.js'
import './Trainers.css'

export default function Trainers() {
  return (
    <section id="trainers" className="section trainers">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Our Coaches</p>
          <h2 className="section-title">MEET THE<br /><span className="accent-text">TRAINERS</span></h2>
          <p className="section-subtitle">
            Certified professionals dedicated to your progress — on and off the floor.
          </p>
        </Reveal>
        <div className="trainers-grid">
          {trainers.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className="trainer-card">
                <div className="trainer-img">
                  <img src={t.image} alt={t.name} loading="lazy" />
                </div>
                <div className="trainer-info">
                  <h3>{t.name}</h3>
                  <span className="trainer-role">{t.role}</span>
                  <p>{t.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
